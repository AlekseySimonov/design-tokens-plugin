# design-tokens-plugin

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
yarn
```

### Compile and Hot-Reload for Development

```sh
yarn dev
```

### Type-Check, Compile and Minify for Production

```sh
yarn build
```

### Package the Figma plugin

```sh
yarn archive
```

This runs the production build and creates `releases/design-tokens-plugin-v<version>.zip`
using the version from `package.json`. Running it again replaces the ZIP for that version.
Extract the archive and import `manifest.json` from the `design-tokens-plugin-v<version>` folder in Figma.

### GitHub releases

Each push to `main` builds the plugin and updates a GitHub release draft.
Release Drafter groups merged pull requests by label and selects the highest
version bump since the last published release.

| Pull request labels | Version bump |
| --- | --- |
| `breaking-change`, `major` | Major |
| `feature`, `new-feature`, `minor` | Minor |
| Any other labels or none | Patch |

After changing labels, run **Actions → Release Drafter → Run workflow** on
`main` to refresh the draft. The workflow replaces `design-tokens-plugin.zip`
with a build containing the versioned folder for the proposed tag, e.g.
`design-tokens-plugin-v1.2.3`. It changes `package.json` only on the runner.

Once the workflow succeeds, review the draft and ZIP in **Releases** and
select **Publish release**.

### Lint with [ESLint](https://eslint.org/)

```sh
yarn lint
```
