# Contributing to Symbiote

## Pick a starting point

- [Report a bug](https://github.com/vishalx0707/symbiote/issues/new?template=bug.yml) or [suggest an idea](https://github.com/vishalx0707/symbiote/issues/new?template=idea.yml).
- For a typo or example, open the file on GitHub, use the pencil button and propose your edit. This works from a phone.
- For code, [fork Symbiote](https://github.com/vishalx0707/symbiote/fork) and clone your fork. Use Node.js 24 and npm.

## See your change

```sh
git switch -c my-change
npm run dev
```

Open [127.0.0.1:3000](http://127.0.0.1:3000), tap the circle and tap again to reverse. Save your edit and reload. Stop the server with Ctrl+C. No install or credentials are needed for the demo.

| To change | Edit |
| --- | --- |
| Animation, theme state or cleanup | [symbiote.js](symbiote.js) |
| Demo layout and controls | [index.html](index.html) |
| Public options | [symbiote.d.ts](symbiote.d.ts) and [README](README.md) |
| Browser behavior or type checks | [test/](test/) |

## Test and submit

```sh
npm ci
npm run setup
npm run check
```

Setup installs Chromium. On Linux, use `npx playwright install --with-deps chromium` if system libraries are missing. You can skip setup when `CHROMIUM_PATH` points to an existing Chromium executable. The check runs browser tests, verifies types, builds the demo and previews the npm package.

Keep the browser module dependency-free. For a fix, add a small test and describe how to reproduce the original issue. For motion changes, try rapid taps, mobile and reduced motion. Please keep screenshots free of personal details.

Commit your edits, push the branch to your fork and open a pull request against `vishalx0707/symbiote:main`. GitHub runs the checks and installs the package in an empty project. Docs-only edits can use those checks directly.

## Publishing from GitHub

For the first release, verify the five files with `npm pack --dry-run` and publish once from an authenticated checkout with `npm publish --access public`. In the npm package settings, add GitHub Actions as a trusted publisher with owner `vishalx0707`, repository `symbiote`, workflow `publish.yml`, no environment, and publish permission. No npm token is needed in GitHub.

For subsequent releases, open [New release](https://github.com/vishalx0707/symbiote/releases/new) on GitHub. Select a reviewed commit on main, create a new stable tag such as `v1.0.1` higher than the current npm version, add notes and publish the release. The workflow takes the version from the tag in a temporary checkout. It does not commit a version bump to main.

Drafts, prereleases and ordinary pushes do not publish. Check the [publish run](https://github.com/vishalx0707/symbiote/actions/workflows/publish.yml) and verify the version on npm. A failed run leaves the GitHub release visible. Check npm before retrying because published versions cannot be reused.
