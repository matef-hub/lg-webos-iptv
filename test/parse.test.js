// Run with: npm test  (Node 18 or newer, no dependencies)
const test = require("node:test");
const assert = require("node:assert");
global.window = {};
const P = require("../js/parse.js");

const SAMPLE = [
  "#EXTM3U",
  '#EXTINF:-1 tvg-id="a" tvg-logo="http://x/l.png" group-title="News",Chan A',
  "http://h/live/1.m3u8",
  '#EXTINF:-1 group-title="Movies",Film (2020)',
  "http://h/movie/u/p/2.mp4",
  '#EXTINF:-1 group-title="Shows",Show S01E02',
  "http://h/series/u/p/3.mkv",
].join("\n");

test("parseM3U reads name, logo, group and tvg-id", () => {
  const r = P.parseM3U(SAMPLE);
  assert.strictEqual(r.length, 3);
  assert.strictEqual(r[0].name, "Chan A");
  assert.strictEqual(r[0].logo, "http://x/l.png");
  assert.strictEqual(r[0].cat, "News");
  assert.strictEqual(r[0].tvgId, "a");
});

test("parseM3U classifies live, movies and series by URL", () => {
  const r = P.parseM3U(SAMPLE);
  assert.deepStrictEqual(r.map((x) => x.type), ["live", "movies", "series"]);
});

test("parseM3U gives every entry a unique id", () => {
  const ids = P.parseM3U(SAMPLE).map((x) => x.id);
  assert.strictEqual(new Set(ids).size, ids.length);
});

test("parseM3U ignores a file with no entries", () => {
  assert.strictEqual(P.parseM3U("#EXTM3U\n").length, 0);
});

test("normServer adds http:// and strips a trailing slash", () => {
  assert.strictEqual(P.normServer("egy.example:8080/"), "http://egy.example:8080");
});

test("parseM3U exposes the url-tvg guide link as epgUrl", () => {
  const r = P.parseM3U('#EXTM3U url-tvg="http://e/x.xml"\n#EXTINF:-1,A\nhttp://h/1.m3u8\n');
  assert.strictEqual(r.epgUrl, "http://e/x.xml");
});
