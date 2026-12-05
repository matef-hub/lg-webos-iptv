# Contributing to oTTo

Thanks for helping. oTTo is a small project run by one maintainer, so short, focused pull requests get reviewed fastest.

## Ground rules

- **Stay light.** The target is a TV with little memory and Chromium 68 (webOS 5.x). No frameworks, no new runtime libraries, no build step. Lazy loading, small DOM, no heavy effects.
- **ES5 style.** Use `var` and `function`. No arrow functions, `let`/`const`, template strings, `?.` or `??` in files under `js/`. Chromium 68 does not support all of these, and a syntax error breaks the whole app on the TV.
- **No secrets or personal data.** Never commit server addresses, usernames, passwords, MAC addresses, playlist URLs or API keys, in code, tests, screenshots or issue text.
- **Bring your own content.** Do not add channel lists, provider links or pirate sources. The built-in list in `js/freech.js` holds only official channels that their owners stream free online, with the source site named.
- **Keep credit and license.** The MIT license and the Mimo IPTV attribution in `LICENSE` and the README stay.
- **Arabic and English.** English text in the code is the source. Add the Arabic string in `js/i18n.js`. Anything missing from Arabic falls back to English, so nothing breaks, but please add it.
- **Keep storage keys stable.** The app ID `io.byoplayer.tv` and the localStorage keys do not change, so users keep their settings on update.

## Run it

```
git clone https://github.com/matef-hub/lg-webos-iptv.git
cd lg-webos-iptv
npm run serve        # then open http://localhost:8100
```

The app is static files. Use a desktop browser for most work. Remote control behaviour (arrow keys, Back, OK) can be tried with the keyboard.

## Test it

```
npm test                               # playlist parser tests, Node 18+
npm run build && npm run check         # builds dist/otto.ipk and checks its layout
```

CI runs the same steps on every pull request: a syntax check of every JavaScript file, the tests, the `.ipk` build and the layout check.

The `.ipk` must be built with `scripts/build-ipk.py` (or `ares-package`). The TV installer rejects archives with a different layout, for example GNU `ar` style member names or `./` tar paths. `scripts/check-ipk.py` catches that. Do not build packages with plain `ar` or `tar`.

If you can test on a real LG TV, say which model and webOS version in the pull request. If you cannot, say that too. Both are fine.

## Sending a pull request

1. Fork, then make a branch from `main`. Do not push to `main`.
2. Keep the change to one thing. If you also spot something unrelated, open a separate PR or issue.
3. Add or update a test when you change parsing code in `js/parse.js` or `js/stalker.js`.
4. For UI changes, add a screenshot. Check the Arabic (RTL) layout as well as English.
5. Fill in the pull request template.
6. Be ready for review comments. The maintainer decides what is merged.

Releases and published `.ipk` files are made by the maintainer only. Please do not bump the version or attach packages.

## Reporting problems

Use the bug report template. Remove all credentials and addresses first. For a security problem, do not open a public issue: use GitHub's private vulnerability reporting on the repository's Security tab if it is enabled, or contact the maintainer through his GitHub profile.

## Where to start

Issues labelled `good first issue` are small and described in full. Comment on one before you start so two people do not do the same work.
