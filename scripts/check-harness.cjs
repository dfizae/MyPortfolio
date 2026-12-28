#!/usr/bin/env node
// 하네스 무결성 검사: 미러 동기화, JSON 유효성, 스킬 잠금, 규칙·스킬 frontmatter, 진입점 연결, 문서가 가리키는 경로, DESIGN.md §9 항목 수
//
//   node scripts/check-harness.cjs            통과하면 한 줄, 실패하면 실패한 항목만 출력 (에이전트 토큰 절약)
//   node scripts/check-harness.cjs --verbose  항목별 결과를 모두 출력
//
// 셸 대신 node로 실행해 Windows와 macOS에서 같은 결과를 낸다.
const fs = require("fs");
const path = require("path");

process.chdir(path.join(__dirname, ".."));
const VERBOSE = process.argv.includes("--verbose");

// ---------- 결과 수집 ----------
const sections = [];
let current = null;
function section(title) {
  current = { title, lines: [], failed: false };
  sections.push(current);
}
function log(line) {
  current.lines.push(line);
}
function fail(line) {
  current.failed = true;
  if (line) current.lines.push(line);
}

/** 디렉터리 아래 모든 파일의 상대 경로 목록 (정렬) */
function listFiles(dir) {
  const out = [];
  const walk = (cur) => {
    for (const ent of fs.readdirSync(cur, { withFileTypes: true })) {
      const full = path.join(cur, ent.name);
      if (ent.isDirectory()) walk(full);
      else out.push(path.relative(dir, full).split(path.sep).join("/"));
    }
  };
  if (fs.existsSync(dir)) walk(dir);
  return out.sort();
}

/** 한쪽에만 있거나 내용이 다른 파일 목록. 줄바꿈(CRLF/LF) 차이는 같은 것으로 본다 */
function diffDirs(a, b) {
  const read = (p) => fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n");
  const fa = listFiles(a);
  const fb = new Set(listFiles(b));
  const problems = [];
  for (const f of fa) {
    if (!fb.has(f)) problems.push(`Only in ${a}: ${f}`);
    else if (read(path.join(a, f)) !== read(path.join(b, f))) problems.push(`Files ${a}/${f} and ${b}/${f} differ`);
  }
  const sa = new Set(fa);
  for (const f of fb) if (!sa.has(f)) problems.push(`Only in ${b}: ${f}`);
  return problems;
}

function frontmatter(file) {
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
  if (lines[0] !== "---") return null;
  const end = lines.indexOf("---", 1);
  return end === -1 ? null : lines.slice(1, end);
}

// ---------- 검사 ----------
for (const d of ["rules", "skills"]) {
  section(`.agents/${d} ↔ .claude/${d}`);
  const problems = diffDirs(`.agents/${d}`, `.claude/${d}`);
  if (problems.length === 0) log("  OK");
  else {
    fail("  FAIL: 미러 불일치 (pnpm run harness:sync)");
    for (const p of problems.slice(0, 20)) log(`  ${p}`);
    if (problems.length > 20) log(`  … 외 ${problems.length - 20}건`);
  }
}

section("JSON 파싱");
for (const f of [".claude/settings.json", "skills-lock.json", "scripts/token-allowlist.json"]) {
  if (!fs.existsSync(f)) {
    if (f === ".claude/settings.json") log(`  -- ${f} 없음(훅·권한을 쓰지 않는 상태)`);
    else fail(`  FAIL: ${f} 없음`);
    continue;
  }
  try {
    JSON.parse(fs.readFileSync(f, "utf8"));
    log(`  OK ${f}`);
  } catch {
    fail(`  FAIL: ${f} 파싱 오류`);
  }
}

section("skills-lock.json 이 모든 스킬을 추적하는지");
{
  let lock = {};
  try {
    lock = JSON.parse(fs.readFileSync("skills-lock.json", "utf8"));
  } catch {
    fail("  FAIL: skills-lock.json 파싱 오류");
  }
  const skills = fs.existsSync(".agents/skills")
    ? fs
        .readdirSync(".agents/skills", { withFileTypes: true })
        .filter((e) => e.isDirectory())
        .map((e) => e.name)
        .sort()
    : [];
  for (const name of skills) {
    if (lock.skills && lock.skills[name]) log(`  OK ${name}`);
    else fail(`  FAIL: skills-lock.json 에 ${name} 없음`);
  }
  for (const name of Object.keys(lock.skills ?? {})) {
    if (!skills.includes(name)) fail(`  FAIL: skills-lock.json 에만 있는 스킬 ${name} (폴더 없음)`);
  }
  if (!current.failed) log(`  OK 스킬 ${skills.length}개`);
}

section("규칙 frontmatter(paths)");
{
  const rules = fs.existsSync(".agents/rules") ? fs.readdirSync(".agents/rules").filter((f) => f.endsWith(".md")).sort() : [];
  for (const f of rules) {
    const fm = frontmatter(`.agents/rules/${f}`);
    if (!fm || !fm.some((l) => l.startsWith("paths:"))) fail(`  FAIL: .agents/rules/${f} 에 paths frontmatter 없음`);
    if (!/^\d{2}-[a-z0-9-]+\.md$/.test(f)) fail(`  FAIL: .agents/rules/${f} 이름은 NN-topic.md 로 쓴다`);
  }
  if (!current.failed) log(`  OK 규칙 ${rules.length}개`);
}

section("스킬 frontmatter(name = 폴더 이름, description)");
{
  const dirs = fs.existsSync(".agents/skills")
    ? fs.readdirSync(".agents/skills", { withFileTypes: true }).filter((e) => e.isDirectory())
    : [];
  for (const d of dirs) {
    const file = `.agents/skills/${d.name}/SKILL.md`;
    if (!fs.existsSync(file)) {
      fail(`  FAIL: ${file} 없음`);
      continue;
    }
    const fm = frontmatter(file) ?? [];
    const name = (fm.find((l) => l.startsWith("name:")) ?? "").replace("name:", "").trim();
    if (name !== d.name) fail(`  FAIL: ${file} 의 name(${name || "없음"})이 폴더 이름과 다르다`);
    if (!fm.some((l) => l.startsWith("description:"))) fail(`  FAIL: ${file} 에 description 없음`);
  }
  if (!current.failed) log(`  OK 스킬 ${dirs.length}개`);
}

section("진입점 연결 (CLAUDE.md → AGENTS.md)");
// AGENTS.md가 있으면 Claude Code가 함께 읽도록 CLAUDE.md가 불러와야 한다.
if (!fs.existsSync("AGENTS.md")) log("  -- AGENTS.md 없음");
else if (!/^@AGENTS\.md\s*$/m.test(fs.readFileSync("CLAUDE.md", "utf8"))) fail("  FAIL: CLAUDE.md 에 @AGENTS.md 줄이 없다");
else log("  OK");

// 로컬에만 두는 문서. 저장소에 없어 CI의 깨끗한 체크아웃에는 없다. 없으면 이 문서를 읽는 항목만 건너뛴다.
// docs/ 에는 저장소에 올리는 파일이 하나도 없어, 깨끗한 체크아웃에는 폴더째 없다.
const LOCAL_ONLY_DOCS = ["docs/", "docs/DESIGN.md", "docs/harness.md"];

section("하네스 문서가 가리키는 경로가 있는지");
{
  // 백틱 안의 저장소 경로만 본다. <slug> 같은 자리표시자, 글롭, 생성 파일(+types)은 건너뛴다.
  const docs = ["AGENTS.md", "docs/harness.md", ...listFiles(".agents").map((f) => `.agents/${f}`)].filter((f) =>
    f.endsWith(".md") && fs.existsSync(f),
  );
  const PATH = /^(?:\.agents|\.claude|src|docs|content|scripts|public)\/[^\s`*<>{}|]*$/;
  const missing = [];
  let count = 0;
  for (const doc of docs) {
    for (const m of fs.readFileSync(doc, "utf8").matchAll(/`([^`\n]+)`/g)) {
      const p = m[1].trim();
      if (!PATH.test(p) || p.includes("+types")) continue;
      count++;
      if (LOCAL_ONLY_DOCS.includes(p)) continue;
      if (!fs.existsSync(p.replace(/\/$/, ""))) missing.push(`${doc}: ${p}`);
    }
  }
  if (missing.length) {
    fail(`  FAIL: 없는 경로 ${missing.length}개 — 문서를 고치거나 파일 위치를 확인한다`);
    for (const s of missing.slice(0, 20)) log(`    ${s}`);
  } else log(`  OK 경로 ${count}개`);
}

section("DESIGN.md §9 항목 수와 형식");
{
  // §9는 지금 유효한 규칙만 두는 절이다. 덧붙이기만 하다 96개까지 쌓여 문서의 절반이 됐었다(2026-12-23에 59개로 정리).
  // 한도를 넘으면 실패시켜, 하나를 더할 때 뒤집힌 항목을 지우거나 같은 주제를 합치게 한다.
  // 항목을 줄였으면 이 숫자도 같이 낮춘다. 올리는 일은 검사를 느슨하게 하는 것이라 먼저 묻는다(AGENTS.md "작업 범위와 승인").
  const DESIGN_RULES_MAX = 59;
  const file = "docs/DESIGN.md";
  const text = fs.existsSync(file) ? fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n") : "";
  const start = text.search(/^## 9\. /m);
  if (!fs.existsSync(file)) log(`  -- ${file} 없음 (로컬에만 두는 문서라 건너뜀)`);
  else if (start === -1) fail(`  FAIL: ${file} 에 "## 9. " 절이 없다`);
  else {
    const rest = text.slice(start + 1);
    const end = rest.search(/^## /m);
    const bullets = (end === -1 ? rest : rest.slice(0, end)).split("\n").filter((l) => l.startsWith("- "));
    // 날짜 없는 글머리로 한도를 비껴가지 못하게 형식도 본다. 코드 주석이 "§9 날짜"로 항목을 가리킨다.
    const malformed = bullets.filter((l) => !/^- \[\d{4}-\d{2}-\d{2}\] \S/.test(l));
    for (const l of malformed.slice(0, 5)) fail(`  FAIL: §9 항목은 "- [YYYY-MM-DD] 규칙 — 왜"로 쓴다: ${l.slice(0, 60)}`);
    if (bullets.length > DESIGN_RULES_MAX) {
      fail(`  FAIL: §9 항목 ${bullets.length}개 (한도 ${DESIGN_RULES_MAX}개)`);
      log("    새 규칙을 더하려면 뒤집힌 항목을 지우거나 같은 주제의 항목을 합친다. 값과 모양은 §2~§7의 해당 절에 적는다.");
    }
    if (!current.failed) log(`  OK 항목 ${bullets.length}개 (한도 ${DESIGN_RULES_MAX}개)`);
  }
}

// ---------- 출력 ----------
const failed = sections.filter((s) => s.failed);
if (VERBOSE || failed.length) {
  for (const s of VERBOSE ? sections : failed) {
    console.log(`▶ ${s.title}${s.failed ? "  ✗" : ""}`);
    for (const l of s.lines) console.log(l);
  }
  console.log();
}
if (failed.length) {
  console.log(`하네스 검사 실패: ${failed.length}/${sections.length}개 항목 (${failed.map((s) => s.title).join(" · ")})`);
  process.exit(1);
}
console.log(`하네스 검사 통과 (${sections.length}개 항목)`);
