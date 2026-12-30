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

// Leave the source fields empty so these fixtures contain no server or account.
const SOURCE = { server: "", user: "", pass: "" };

test("mapXtream matches live categories across string and numeric IDs", () => {
  const categories = [{ category_id: "4", category_name: "Nature" }];
  const channels = P.mapXtream(SOURCE, "live", categories, [
    { stream_id: 11, category_id: 4, name: "Meadow", added: "123", stream_icon: "leaf.png" },
  ]);
  assert.strictEqual(channels.length, 1);
  const item = channels[0];
  assert.strictEqual(item.id, "l11");
  assert.strictEqual(item.type, "live");
  assert.strictEqual(item.name, "Meadow");
  assert.strictEqual(item.cat, "Nature");
  assert.strictEqual(item.logo, "leaf.png");
  assert.strictEqual(item.added, 123);
  assert.match(item.url, /\/live\/.*\/11\.m3u8$/);
});

test("mapXtream supplies defaults for a movie without optional metadata", () => {
  const [movie] = P.mapXtream(SOURCE, "movies", [], [{ stream_id: 12, name: "Low Tide" }]);
  assert.strictEqual(movie.id, "v12");
  assert.strictEqual(movie.streamId, 12);
  assert.strictEqual(movie.cat, "Other");
  assert.strictEqual(movie.logo, "");
  assert.strictEqual(movie.rating, 0);
  assert.match(movie.url, /\/movie\/.*\/12\.mp4$/);
});

test("mapXtream reads series IDs, covers and modification times", () => {
  const [show] = P.mapXtream(SOURCE, "series", [], [
    { series_id: 13, name: "Paper Kites", cover: "kite.jpg", last_modified: "456", rating: "8.5" },
  ]);
  assert.strictEqual(show.id, "s13");
  assert.strictEqual(show.seriesId, 13);
  assert.strictEqual(show.logo, "kite.jpg");
  assert.strictEqual(show.added, 456);
  assert.strictEqual(show.rating, 8.5);
});

test("mapEpisodes orders seasons numerically and accepts arrays and keyed episodes", () => {
  const episodes = P.mapEpisodes(SOURCE, {
    episodes: {
      10: { first: { id: 21, episode_num: 1, title: "الحلقة 1", direct_source: "  preview.webm  " } },
      "02": [{
        id: 20, episode_num: "3", title: "Paper Kites S02E03 - The Hill",
        container_extension: ".mkv", info: { movie_image: "hill.jpg" },
      }],
    },
  });
  assert.deepStrictEqual(episodes.map((e) => e.season), [2, 10]);
  assert.strictEqual(episodes[0].episode, 3);
  assert.strictEqual(episodes[0].title, "The Hill");
  assert.strictEqual(episodes[0].thumb, "hill.jpg");
  assert.match(episodes[0].url, /\/series\/.*\/20\.mkv$/);
  assert.strictEqual(episodes[1].name, "S10 E1");
  assert.strictEqual(episodes[1].url, "preview.webm");
});

test("mapEpisodes avoids a dangling E when the number and title are missing", () => {
  const [episode] = P.mapEpisodes(SOURCE, { episodes: { 4: [{ id: 22 }] } });
  assert.strictEqual(episode.id, "e22");
  assert.strictEqual(episode.episode, 0);
  assert.strictEqual(episode.name, "S4");
  assert.match(episode.url, /\/22\.mp4$/);
});

test("empty Xtream streams and episodes produce no items", () => {
  assert.deepStrictEqual(P.mapXtream(SOURCE, "live", [], []), []);
  assert.deepStrictEqual(P.mapEpisodes(SOURCE, { episodes: { 1: [] } }), []);
  assert.deepStrictEqual(P.mapEpisodes(SOURCE, {}), []);
});
