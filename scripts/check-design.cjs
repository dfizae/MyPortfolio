#!/usr/bin/env node
// 디자인 검사: 빌드된 페이지(build/client)를 impeccable 검사기로 훑어 기준 목록에 없는 새 발견만 실패로 알린다.
//
//   node scripts/check-design.cjs            통과하면 한 줄, 실패하면 새 발견만 출력 (에이전트 토큰 절약)
//   node scripts/check-design.cjs --verbose  기준 목록에 있는 발견까지 모두 출력
//
// 검사기는 HTML을 해석해야 대비·패딩·겹친 카드 규칙이 돈다. src의 tsx는 정규식 규칙만 걸리므로 빌드 결과를 본다.
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
process.chdir(ROOT);
const VERBOSE = process.argv.includes("--verbose");
const TARGET = "build/client";
const BASELINE = "scripts/design-baseline.json";
const CLI = "node_modules/impeccable/cli/bin/cli.js";

function stop(message) {
  console.log(message);
  process.exit(1);
}

/** 디렉터리 아래 파일 중 가장 최근 수정 시각 */
function newestMtime(dir) {
  let newest = 0;
  if (!fs.existsSync(dir)) return newest;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    newest = Math.max(newest, ent.isDirectory() ? newestMtime(full) : fs.statSync(full).mtimeMs);
  }
  return newest;
}

// ---------- 준비 ----------
if (!fs.existsSync(CLI)) stop(`디자인 검사 실패: ${CLI} 없음 (pnpm install --frozen-lockfile)`);
if (!fs.existsSync(`${TARGET}/index.html`)) stop(`디자인 검사 실패: ${TARGET}/index.html 없음 (pnpm run build 뒤에 실행한다)`);
// 오래된 빌드를 보고 통과로 보고하지 않도록, 소스가 빌드보다 새로우면 멈춘다.
const builtAt = fs.statSync(`${TARGET}/index.html`).mtimeMs;
if (Math.max(newestMtime("src"), newestMtime("content")) > builtAt) {
  stop(`디자인 검사 실패: ${TARGET}가 src·content보다 오래됐다 (pnpm run build 뒤에 실행한다)`);
}

let baseline = [];
try {
  baseline = JSON.parse(fs.readFileSync(BASELINE, "utf8")).known ?? [];
} catch {
  stop(`디자인 검사 실패: ${BASELINE} 를 읽을 수 없다`);
}

// ---------- 검사기 실행 ----------
// 셸 없이 node로 실행해 경로의 공백과 OS 차이에 영향받지 않는다. 사용 기록 전송은 끈다.
const run = spawnSync(process.execPath, [CLI, "detect", "--json", TARGET], {
  encoding: "utf8",
  maxBuffer: 64 * 1024 * 1024,
  env: { ...process.env, DO_NOT_TRACK: "1" },
});
// 종료 코드: 0 발견 없음, 2 발견 있음, 그 외는 검사 자체가 실패한 것이다.
if (run.error || (run.status !== 0 && run.status !== 2)) {
  stop(`디자인 검사 실패: 검사기가 끝까지 돌지 못했다 (종료 코드 ${run.status})\n${(run.stderr || String(run.error || "")).trim().split("\n").slice(-5).join("\n")}`);
}
let findings = [];
try {
  findings = JSON.parse(run.stdout || "[]");
} catch {
  stop("디자인 검사 실패: 검사기 출력(JSON)을 읽을 수 없다");
}

// ---------- 기준 목록과 비교 ----------
// 같은 문제가 항목 수만큼 반복되므로(목록의 li마다 한 건) 규칙 + 내용으로 묶는다. "(and 3 more)"처럼 개수가 붙은 꼬리는 뗀다.
const normalize = (s) => String(s ?? "").replace(/\s*\(and \d+ more\)\s*$/, "").trim();
const keyOf = (rule, snippet) => `${rule}\u0000${normalize(snippet)}`;
const rel = (file) => path.relative(ROOT, file).split(path.sep).join("/");

const groups = new Map();
for (const f of findings) {
  const key = keyOf(f.antipattern, f.snippet);
  if (!groups.has(key)) groups.set(key, { rule: f.antipattern, snippet: normalize(f.snippet), description: f.description, places: [] });
  groups.get(key).places.push(f.line ? `${rel(f.file)}:${f.line}` : rel(f.file));
}
const known = new Set(baseline.map((b) => keyOf(b.rule, b.snippet)));
const fresh = [...groups.entries()].filter(([key]) => !known.has(key)).map(([, g]) => g);
const stale = baseline.filter((b) => !groups.has(keyOf(b.rule, b.snippet)));

function print(g) {
  const places = [...new Set(g.places)];
  console.log(`[${g.rule}] ${g.snippet}`);
  console.log(`  위치: ${places.slice(0, 3).join(", ")}${places.length > 3 ? ` 외 ${places.length - 3}곳` : ""}`);
  console.log(`  → ${g.description}`);
}

if (VERBOSE) {
  console.log(`▶ 기준 목록에 있는 발견 ${groups.size - fresh.length}건`);
  for (const [key, g] of groups) if (known.has(key)) print(g);
  console.log();
}
if (fresh.length || stale.length) {
  if (fresh.length) {
    console.log(`▶ 새 발견 ${fresh.length}건 — 고치거나, 의도한 것이면 사용자에게 알린다. 통과시키려고 ${BASELINE}에 넣지 않는다`);
    for (const g of fresh) print(g);
  }
  for (const b of stale) console.log(`${BASELINE}  [${b.rule}] ${b.snippet}  — 더 이상 나오지 않는다. 목록에서 지운다`);
  console.log(`\n디자인 검사 실패: 새 발견 ${fresh.length}건, 지울 기준 항목 ${stale.length}건`);
  process.exit(1);
}
console.log(`디자인 검사 통과 (${TARGET}, 기준 목록 ${baseline.length}건 외 새 발견 없음)`);
