# oTTo

A light IPTV player for LG webOS TVs. You bring your own playlist or provider login; oTTo gives you a fast TV interface for it. **No channels, subscriptions or credentials are included.**

oTTo is a fork of [Mimo IPTV](https://github.com/mhassan9021/Mimo-IPTV-Lg-webos-tv-) (MIT), reworked by Mohamed Atef. The original license and credit stay in [LICENSE](LICENSE). The Arabic README is in [README.ar.md](README.ar.md).

![The home screen in 0.9.66](docs/screenshots/01-home.jpg)

The home screen draws four cards, and each one carries a poster collage built only from its own section: channel logos for Live TV, film posters for Movies, series posters for Series, and exactly the titles saved in Favourites. A card shows one layer per item up to four, so a short list stays short instead of borrowing from another section. The collage drifts slowly and the front poster breathes a little, with transform and opacity only. The cursor lands on Movies when the app opens, so nothing starts playing by itself.

| Live TV (built-in free channels) | Settings |
|---|---|
| ![Live TV](docs/screenshots/02-live-tv.png) | ![Settings](docs/screenshots/03-settings.png) |

The screenshots are the real app running in desktop Chrome with sample content. The interface is Arabic (right-to-left) by default.

## What it does

- **Home screen:** four cards (Live TV, Movies, Series, Favourites), each with a poster collage from its own section, a slow drift and a soft focus ring. The count on a card matches what the card holds.
- **Splash:** the name oTTo runs in letter by letter under the icon instead of a progress bar, once, in about 1.2 seconds.
- **Sources:** Xtream login, M3U link, M3U file, and Stalker/Ministra portal. Manage them in Settings, Accounts. Stalker needs the TV's helper service, so it works on the TV, not in a desktop browser.
- **Live TV screen:** three columns, with the provider groups on the rail, country flags and network badges on the channels, and a preview panel that plays the selected channel. Channel logos sit on a dark tile, so a white logo stays visible.
- **Free channels:** a separate built-in account with about 49 official channels that their owners stream free online (news, sport, documentary, kids, culture, religion). Streams can change or go offline at any time.
- **Fast on small TVs:** plain JavaScript, HTML and CSS with no framework, aimed at Chromium 68 (webOS 5.x). Lists show 24 items per page, off-screen images are unloaded, and the player is torn down on exit. The home screen animates transform and opacity only, and nothing plays until you press OK.
- **Library cache:** channels, movies and series are cached on the TV, so the app opens at once and refreshes in the background (every 6, 12 or 24 hours, 12 by default).
- **Movies and series:** details page with poster, plot and cast, "More like this", an actor page that shows only that actor's titles in your library, episode cards with per-episode progress, and "Continue watching".
- **Metadata:** optional posters, plots and IMDb ratings from TMDB and OMDb, using your own free API keys. Without keys the app still works.
- **TV guide (EPG):** reads XMLTV from the playlist's `url-tvg` or the account, loaded only when needed.
- **Playback:** hls.js first, with fallback to the native player. Audio and subtitle track choice, subtitle search (MySubs, SubDL), next episode autoplay.
- **Clock and weather:** the top bar shows the time, the date and the weather, and it fails quietly when the network is out.
- **Manage lists:** the list manager is a card grid with tick and cross marks, move mode and page turning, and it keeps the saved order.
- **Languages:** Arabic (RTL, default) and English, switchable in Settings, Language.
- **Privacy:** settings, favourites, progress and caches live in the TV's local storage. Credentials are not in this repository or in any release.

## Install on an LG TV

You need a computer, the same network as the TV, and a free LG developer account.

1. Install the webOS CLI: `npm i -g @webos-tools/cli`
2. On the TV, install the **Developer Mode** app from the LG Content Store, sign in, turn Dev Mode on, and note the TV's IP address and passphrase.
3. Register the TV: 
   ```
   ares-setup-device --add mytv -i "host=TV_IP" -i "port=9922" -i "username=prisoner"
   ares-novacom --device mytv --getkey
   ```
4. Package and install from the project root:
   ```
   ares-package . services/io.byoplayer.tv.service -o dist --exclude test --exclude node_modules
   ares-install --device mytv dist/io.byoplayer.tv_0.9.66_all.ipk
   ```
5. Open oTTo, then Settings, Add account, and enter your Xtream, M3U or Stalker source.

A Developer Mode session lasts 1000 hours. Open the Developer Mode app and press Extend now and then.

Tested by the maintainer on webOS 5.6. Other webOS versions are untested.

## Build from source

No build step is needed to run it: the app is static files.

```
git clone https://github.com/matef-hub/lg-webos-iptv.git
cd lg-webos-iptv
npm run serve        # python3 -m http.server 8100, then open http://localhost:8100
npm test             # parser tests (Node 18 or newer)
```

To make an `.ipk` without the webOS CLI, use the repo's builder. It writes the archive the way `ares-package` does, because the TV's installer rejects other layouts:

```
python3 scripts/build-ipk.py 0.9.66 dist/otto.ipk
python3 scripts/check-ipk.py dist/otto.ipk
```

In a desktop browser, Xtream servers that block CORS may fail to connect. On the TV the requests go through the helper service, so this does not apply there.

## Project layout

| Path | What it is |
|---|---|
| `index.html`, `css/` | The page and styles (`rtl.css` holds the right-to-left overrides) |
| `js/app.js` | Most of the UI: tabs, rows, home collage, dialogs, player, settings |
| `js/parse.js`, `js/stalker.js` | M3U, Xtream and Stalker parsing |
| `js/meta.js` | TMDB and OMDb lookups and cache |
| `js/i18n.js` | Arabic strings. English is the source text and the fallback |
| `js/freech.js` | The built-in free channel list |
| `services/io.byoplayer.tv.service/` | The webOS helper service (network fetches, Stalker) |
| `scripts/` | `.ipk` builder and checker |
| `docs/screenshots/` | The screenshots used in this README |
| `test/` | Node tests |

## Contributing

Pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first. Open issues labelled `good first issue` are a good place to start.

## Known limits

- Tested on one TV model and webOS version only.
- Test coverage is small: only the playlist parsers have automated tests. The UI is checked by hand.
- The app ID `io.byoplayer.tv` and the local storage keys stay fixed between versions so users keep their settings on update.

## Main Contributors

- **Mohamed Atef** ([@matef-hub](https://github.com/matef-hub)): project owner and main developer. The home collage, the Live TV screen, the player and the packaging all come from his work.
- **Rishav Raj** ([@rishav-raj-genx](https://github.com/rishav-raj-genx)): added the dependency-free ES5 syntax check that runs in CI ([#24](https://github.com/matef-hub/lg-webos-iptv/pull/24)), so a browser API the TV cannot run is caught before a release.

## License

MIT, see [LICENSE](LICENSE). Original work by mhassan9021 (Mimo IPTV). Modifications by Mohamed Atef.
