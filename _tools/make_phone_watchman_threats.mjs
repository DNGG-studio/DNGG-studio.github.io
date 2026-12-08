// スマホ見張り番の「危険情報のリスト」（phone-watchman/threats.json）を作る。
// GitHub Actions（.github/workflows/phone-watchman-threats.yml）が毎日動かす。手で動かすときは：
//
//   node _tools/make_phone_watchman_threats.mjs
//
// アプリはこのファイルを取ってきて、スマホの中だけで照らし合わせる（スマホの情報はどこにも送らない）。
// 元の情報（どれも機械で読める形で公開されているもの）：
// - ストーカーウェアのパッケージ名と署名（SHA-1）：Echap「stalkerware-indicators」（CC BY 4.0）
// - ブラウザーが外したルート証明書（SHA-256）：CCADB「Removed CA Certificate Report」（CDLA-Permissive-2.0）
// - Android の最新のセキュリティパッチの月：Android のセキュリティ情報（asb-overview）
// 1 つの元が取れなかったり、数が少なすぎたりしたときは、その部分だけ前のファイルの中身を使う。
// 中身が変わらなければファイルを書き換えない（毎日の無駄な更新をしない）。
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const OUT = join(ROOT, "phone-watchman", "threats.json");

const STALKERWARE_URL = "https://raw.githubusercontent.com/AssoEchap/stalkerware-indicators/master/ioc.yaml";
const REMOVED_ROOTS_URL = "https://ccadb.my.salesforce-sites.com/mozilla/RemovedCACertificateReportCSVFormat";
const BULLETIN_URL = "https://source.android.com/docs/security/bulletin/asb-overview";

// これより少なければ、取り方がおかしいとみて前の中身を使う
const MIN_STALKERWARE = 20;
const MIN_ROOTS = 20;
const FETCH_TIMEOUT_MS = 60_000;

const SOURCES = [
  { name: "Stalkerware Indicators (Echap)", url: "https://github.com/AssoEchap/stalkerware-indicators", license: "CC BY 4.0" },
  { name: "Common CA Database (CCADB) – Removed CA Certificate Report", url: "https://www.ccadb.org/", license: "CDLA-Permissive-2.0" },
  { name: "Android Security Bulletins", url: "https://source.android.com/docs/security/bulletin" },
];

const today = new Date().toISOString().slice(0, 10);

async function get(url) {
  const res = await fetch(url, { headers: { "User-Agent": "phone-watchman-threat-list" }, signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return res.text();
}

/** ioc.yaml（「- name:」で始まる項目の並び）から、名前・パッケージ名・署名を読む。使う形だけを読む小さな読み取り */
export function parseStalkerware(yaml) {
  const list = [];
  let cur = null;
  let field = null;
  for (const raw of yaml.split(/\r?\n/)) {
    const top = raw.match(/^- name:\s*(.+)$/);
    if (top) {
      cur = { name: unquote(top[1]), packages: [], certs: [] };
      list.push(cur);
      field = null;
      continue;
    }
    if (!cur) continue;
    const key = raw.match(/^  ([a-z_]+):\s*(.*)$/);
    if (key) {
      field = key[2] === "" ? key[1] : null;
      continue;
    }
    const item = raw.match(/^  - (.+)$/);
    if (item && field === "packages") cur.packages.push(unquote(item[1]).trim());
    else if (item && field === "certificates") {
      const hex = unquote(item[1]).trim().toUpperCase();
      if (/^[0-9A-F]{40}$/.test(hex)) cur.certs.push(hex);
    } else if (!/^  /.test(raw)) field = null;
  }
  return list
    .filter((s) => s.packages.length || s.certs.length)
    .map((s) => ({ name: s.name, packages: [...new Set(s.packages)].sort(), certs: [...new Set(s.certs)].sort() }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

const unquote = (s) => s.trim().replace(/^['"]|['"]$/g, "");

/** CSV（引用符の中の改行・"" に対応） */
export function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

/** 外されたルート証明書のうち、まだ期限が切れていないもの（期限切れのものはもう使えないので気にしない） */
export function parseRemovedRoots(csv, day) {
  const [header, ...rows] = parseCsv(csv);
  const col = (name) => {
    const i = header.indexOf(name);
    if (i < 0) throw new Error(`列がない：${name}`);
    return i;
  };
  const sha = col("SHA-256 Fingerprint");
  const name = col("Root Certificate Name");
  const owner = col("Owner");
  const validTo = col("Valid To [GMT]");
  const byHash = new Map();
  for (const r of rows) {
    const hex = (r[sha] || "").replace(/[^0-9A-Fa-f]/g, "").toUpperCase();
    if (hex.length !== 64) continue;
    const to = (r[validTo] || "").replace(/\./g, "-");
    if (/^\d{4}-\d{2}-\d{2}$/.test(to) && to < day) continue;
    byHash.set(hex, { sha256: hex, name: r[name].trim(), owner: r[owner].trim() });
  }
  return [...byHash.values()].sort((a, b) => a.sha256.localeCompare(b.sha256));
}

/** セキュリティ情報の一覧のページから、いちばん新しいパッチの月（YYYY-MM-01）を読む */
export function parseLatestPatch(html, day) {
  const dates = [...html.matchAll(/\b(20\d\d-[01]\d)-0[15]\b/g)].map((m) => `${m[1]}-01`).filter((d) => d <= day);
  return dates.length ? dates.sort().at(-1) : null;
}

async function main() {
  const prev = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : {};
  const part = async (label, fn, fallback) => {
    try {
      return await fn();
    } catch (e) {
      console.warn(`${label}：前の中身を使う（${e.message}）`);
      return fallback;
    }
  };
  const stalkerware = await part("stalkerware", async () => {
    const list = parseStalkerware(await get(STALKERWARE_URL));
    if (list.length < MIN_STALKERWARE) throw new Error(`少なすぎる：${list.length}`);
    return list;
  }, prev.stalkerware ?? []);
  const removedRoots = await part("removedRoots", async () => {
    const list = parseRemovedRoots(await get(REMOVED_ROOTS_URL), today);
    if (list.length < MIN_ROOTS) throw new Error(`少なすぎる：${list.length}`);
    return list;
  }, prev.removedRoots ?? []);
  const latestPatch = await part("latestPatch", async () => {
    const d = parseLatestPatch(await get(BULLETIN_URL), today);
    if (!d) throw new Error("見つからない");
    // 一覧のページの読み違いで古い月に戻らないようにする
    return prev.latestPatch && prev.latestPatch > d ? prev.latestPatch : d;
  }, prev.latestPatch ?? null);

  const data = { version: 1, latestPatch, removedRoots, stalkerware, sources: SOURCES };
  const { updated: _u, ...prevData } = prev;
  if (JSON.stringify(prevData) === JSON.stringify(data)) {
    console.log("変わらない");
    return;
  }
  writeFileSync(OUT, JSON.stringify({ version: 1, updated: today, ...data }) + "\n");
  console.log(`書いた：stalkerware ${stalkerware.length}・removedRoots ${removedRoots.length}・latestPatch ${latestPatch}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) await main();
