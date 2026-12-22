// 사이트 문구에 쓰는 글자만 담은 글꼴 파일(src/assets/fonts)과 @font-face 선언(src/styles/fonts.css)을 만든다.
// 실행: pnpm run fonts:build. 문구(src/constants)를 바꿨으면 다시 돌린다. 낡았는지는 src/tests/styles/fonts.test.ts가 본다.
//
// 왜: 글꼴 파일 하나에 한글 11,172자가 다 들어 있어 굵기마다 약 160 KB를 받았다. 화면 문구는 그중 수백 자만 쓴다.
// 굵기마다 선언을 둘 둔다. 뒤에 선언한 작은 파일이 문구의 글자를 맡고, 거기 없는 글자(글 본문 등)가 나올 때만 앞의 전체 파일을 받는다.

const fs = require("node:fs");
const path = require("node:path");
const zlib = require("node:zlib");
const crypto = require("node:crypto");
const ts = require("typescript");
const subsetFont = require("subset-font");

const ROOT = path.join(__dirname, "..");
const CONSTANTS_DIR = path.join(ROOT, "src/constants");
const OUT_DIR = path.join(ROOT, "src/assets/fonts");
const OUT_CSS = path.join(ROOT, "src/styles/fonts.css");
const CACHE_DIR = path.join(ROOT, "node_modules/.cache/paperlogy");
const CDN = "https://cdn.jsdelivr.net/gh/projectnoonnu/2408-3@1.0";
const FAMILY = "Paperozi";

// sha256이 있는 굵기만 화면에서 쓴다(font-normal ~ font-extrabold). 원본이 바뀌면 여기서 멈춘다.
const WEIGHTS = [
  { weight: 100, name: "1Thin" },
  { weight: 200, name: "2ExtraLight" },
  { weight: 300, name: "3Light" },
  { weight: 400, name: "4Regular", sha256: "ad469e33f2ee5f96ba7f3e5df09350daac0420c6a60264119da201eb1bbbfae9" },
  { weight: 500, name: "5Medium", sha256: "0fb26c0c6e4d446354570415f03987c4a5bda1895a38f5547e3878d769acecc0" },
  { weight: 600, name: "6SemiBold", sha256: "b1b59a791202385f16458b36b3a4bdc7e5accafa1cd8eaee1dfbb7e94cc9e8cb" },
  { weight: 700, name: "7Bold", sha256: "390de733d213ad164d4089dbc93b8baf49b9bec8d33f49edcb06b60ab014d7cf" },
  { weight: 800, name: "8ExtraBold", sha256: "329c646cc0575dba1a558d34280cab70c57fe811c9aa9542136105e9d3132d5b" },
  { weight: 900, name: "9Black" },
];

// 문구 파일에 글자로 적히지 않는 것: 영문과 숫자, 기호(U+0020~007E)와 줄바꿈 없는 공백(AnimatedLetters가 쓴다).
const BASE_CHARS = [0xa0];
for (let cp = 0x20; cp <= 0x7e; cp++) BASE_CHARS.push(cp);

// 문구 파일(src/constants)의 문자열에 나오는 글자. 주석의 글자는 화면에 나오지 않으므로 문자열만 읽는다.
function collectSiteChars() {
  const chars = new Set(BASE_CHARS);
  const visit = (node) => {
    // 따옴표 문자열과 백틱 문자열의 글자 부분(${} 사이사이)
    if (ts.isStringLiteralLike(node) || ts.isTemplateHead(node) || ts.isTemplateMiddleOrTemplateTail(node)) {
      for (const ch of node.text) chars.add(ch.codePointAt(0));
    }
    ts.forEachChild(node, visit);
  };
  for (const file of fs.readdirSync(CONSTANTS_DIR)) {
    if (!file.endsWith(".ts")) continue;
    const source = fs.readFileSync(path.join(CONSTANTS_DIR, file), "utf8");
    visit(ts.createSourceFile(file, source, ts.ScriptTarget.Latest));
  }
  return chars;
}

// woff2 표 목록에서 이름을 번호로 줄여 적는 표 (W3C WOFF2 "Known Table Tags")
const KNOWN_TAGS = ["cmap", "head", "hhea", "hmtx", "maxp", "name", "OS/2", "post", "cvt ", "fpgm", "glyf", "loca", "prep", "CFF ", "VORG", "EBDT", "EBLC", "gasp", "hdmx", "kern", "LTSH", "PCLT", "VDMX", "vhea", "vmtx", "BASE", "GDEF", "GPOS", "GSUB", "EBSC", "JSTF", "MATH", "CBDT", "CBLC", "COLR", "CPAL", "SVG ", "sbix", "acnt", "avar", "bdat", "bloc", "bsln", "cvar", "fdsc", "feat", "fmtx", "fvar", "gvar", "hsty", "just", "lcar", "mort", "morx", "opbd", "prop", "trak", "Zapf", "Silf", "Glat", "Gloc", "Feat", "Sill"];

// woff2 파일이 담은 글자(코드 포인트)를 cmap 표에서 읽는다.
function readCoverage(woff2) {
  if (woff2.toString("latin1", 0, 4) !== "wOF2") throw new Error("woff2 파일이 아니다");
  const numTables = woff2.readUInt16BE(12);
  const compressedLength = woff2.readUInt32BE(20);
  let pos = 48;
  const readBase128 = () => {
    let value = 0;
    for (;;) {
      const byte = woff2[pos++];
      value = (value << 7) | (byte & 0x7f);
      if (!(byte & 0x80)) return value;
    }
  };
  const tables = [];
  for (let i = 0; i < numTables; i++) {
    const flags = woff2[pos++];
    let tag = KNOWN_TAGS[flags & 0x3f];
    if ((flags & 0x3f) === 0x3f) {
      tag = woff2.toString("latin1", pos, pos + 4);
      pos += 4;
    }
    const version = flags >> 6;
    let length = readBase128();
    // glyf, loca는 변환 버전 3이 "변환 없음"이고, 나머지 표는 0이 "변환 없음"이다. 변환한 표에는 길이가 하나 더 온다.
    const transformed = tag === "glyf" || tag === "loca" ? version !== 3 : version !== 0;
    if (transformed) length = readBase128();
    tables.push({ tag, length });
  }
  const data = zlib.brotliDecompressSync(woff2.subarray(pos, pos + compressedLength));
  let offset = 0;
  for (const table of tables) {
    table.offset = offset;
    offset += table.length;
  }
  const entry = tables.find((table) => table.tag === "cmap");
  const cmap = data.subarray(entry.offset, entry.offset + entry.length);
  const codePoints = new Set();
  for (let i = 0; i < cmap.readUInt16BE(2); i++) {
    const sub = cmap.readUInt32BE(8 + i * 8);
    const format = cmap.readUInt16BE(sub);
    if (format === 4) {
      const segX2 = cmap.readUInt16BE(sub + 6);
      const ends = sub + 14;
      const starts = ends + segX2 + 2;
      const deltas = starts + segX2;
      const offsets = deltas + segX2;
      for (let s = 0; s < segX2; s += 2) {
        const end = cmap.readUInt16BE(ends + s);
        const start = cmap.readUInt16BE(starts + s);
        const delta = cmap.readUInt16BE(deltas + s);
        const rangeOffset = cmap.readUInt16BE(offsets + s);
        for (let cp = start; cp <= end && cp !== 0xffff; cp++) {
          let glyph = (cp + delta) & 0xffff;
          if (rangeOffset !== 0) {
            glyph = cmap.readUInt16BE(offsets + s + rangeOffset + (cp - start) * 2);
            if (glyph !== 0) glyph = (glyph + delta) & 0xffff;
          }
          if (glyph !== 0) codePoints.add(cp);
        }
      }
    } else if (format === 12) {
      for (let g = 0; g < cmap.readUInt32BE(sub + 12); g++) {
        const start = cmap.readUInt32BE(sub + 16 + g * 12);
        const end = cmap.readUInt32BE(sub + 20 + g * 12);
        for (let cp = start; cp <= end; cp++) codePoints.add(cp);
      }
    }
  }
  return codePoints;
}

// 코드 포인트 묶음을 unicode-range 값으로 적는다. 이어진 값은 구간으로 묶는다.
function toUnicodeRange(codePoints) {
  const sorted = [...codePoints].sort((a, b) => a - b);
  const hex = (cp) => cp.toString(16).toUpperCase();
  const parts = [];
  for (let i = 0; i < sorted.length; i++) {
    let j = i;
    while (j + 1 < sorted.length && sorted[j + 1] === sorted[j] + 1) j++;
    parts.push(i === j ? `U+${hex(sorted[i])}` : `U+${hex(sorted[i])}-${hex(sorted[j])}`);
    i = j;
  }
  return parts.join(",");
}

// 원본 파일을 받아 둔다. 받은 것이 적어 둔 해시와 다르면 멈춘다.
async function loadSource({ name, sha256 }) {
  const cached = path.join(CACHE_DIR, `Paperlogy-${name}.woff2`);
  let buffer = fs.existsSync(cached) ? fs.readFileSync(cached) : null;
  if (!buffer) {
    const response = await fetch(`${CDN}/Paperlogy-${name}.woff2`);
    if (!response.ok) throw new Error(`원본을 받지 못했다: Paperlogy-${name}.woff2 (${response.status})`);
    buffer = Buffer.from(await response.arrayBuffer());
    fs.mkdirSync(CACHE_DIR, { recursive: true });
    fs.writeFileSync(cached, buffer);
  }
  const actual = crypto.createHash("sha256").update(buffer).digest("hex");
  if (actual !== sha256) throw new Error(`원본이 적어 둔 것과 다르다: Paperlogy-${name}.woff2 (${actual})`);
  return buffer;
}

function fontFace({ src, weight, unicodeRange }) {
  const lines = [`  font-family: '${FAMILY}';`, `  src: url('${src}') format('woff2');`, `  font-weight: ${weight};`, "  font-display: swap;"];
  if (unicodeRange) lines.push(`  unicode-range: ${unicodeRange};`);
  return `@font-face {\n${lines.join("\n")}\n}\n`;
}

async function main() {
  const siteChars = collectSiteChars();
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const blocks = [];
  const report = [];
  for (const entry of WEIGHTS) {
    const fullUrl = `${CDN}/Paperlogy-${entry.name}.woff2`;
    if (!entry.sha256) {
      // 화면에서 쓰지 않는 굵기는 전과 같이 전체 파일만 선언해 둔다. 쓰지 않으면 받지 않는다.
      blocks.push(fontFace({ src: fullUrl, weight: entry.weight }));
      continue;
    }
    const source = await loadSource(entry);
    const coverage = readCoverage(source);
    // 글꼴에 없는 글자(→, ⛦ 등)는 범위에서 뺀다. 범위에 있으면 그 글자 때문에 파일을 받는다.
    const wanted = [...siteChars].filter((cp) => coverage.has(cp));
    const text = String.fromCodePoint(...wanted);
    // 13, 14는 라이선스 설명과 주소다. 자른 파일 안에도 남긴다(OFL).
    const subset = await subsetFont(source, text, { targetFormat: "woff2", preserveNameIds: [13, 14] });
    const fileName = `Paperlogy-${entry.name}.site.woff2`;
    fs.writeFileSync(path.join(OUT_DIR, fileName), subset);

    blocks.push(fontFace({ src: fullUrl, weight: entry.weight, unicodeRange: toUnicodeRange(coverage) }));
    blocks.push(fontFace({ src: `../assets/fonts/${fileName}`, weight: entry.weight, unicodeRange: toUnicodeRange(wanted) }));
    report.push(`${fileName} ${subset.length} B (원본 ${source.length} B, ${wanted.length}자)`);
  }

  const header = [
    "/* 이 파일은 scripts/build-fonts.cjs가 만든다. 직접 고치지 않는다 (pnpm run fonts:build).",
    "   Paperlogy 글꼴 선언. 굵기마다 전체 파일(CDN) 다음에 사이트 문구의 글자만 담은 작은 파일(.site.woff2)을 둔다.",
    "   범위가 겹치면 뒤에 선언한 것이 먼저 쓰이므로, 문구의 글자는 작은 파일이 맡고 그 밖의 글자가 나올 때만 전체 파일을 받는다.",
    "   문구(src/constants)를 바꾸면 다시 만든다 (docs/DESIGN.md §3.1). */",
  ].join("\n");
  fs.writeFileSync(OUT_CSS, `${header}\n\n${blocks.join("\n")}`);

  for (const line of report) console.log(line);
  console.log(`글꼴 생성 완료 (${report.length}개 굵기, ${path.relative(ROOT, OUT_CSS)})`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
