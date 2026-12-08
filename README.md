# sdg

Source of Sascha Geyer's personal website: a single static page built with [Vite](https://vite.dev),
[typed.js](https://github.com/mattboldt/typed.js) and [tsParticles](https://particles.js.org).

## Development

Requires Node.js 24 (see `.nvmrc`; with nvm run `nvm use`).

```sh
npm install
npm run dev          # dev server on http://localhost:5173 (add `-- --host` to open it on your LAN)
npm run lint
npm run build        # static site in dist/
npm run preview      # serve dist/ locally
```

`dist/` uses relative paths, so it can be uploaded to any static host or subdirectory.

## Releasing

Every push to `master` and every pull request is linted and built by the CI workflow.

To cut a release, bump the version and push the tag:

```sh
npm version patch    # or minor / major: updates package.json, commits, and tags vX.Y.Z
git push --follow-tags
```

The tag triggers the release workflow, which builds the site and creates a GitHub release with
generated notes and the built site attached as `sdg-vX.Y.Z.zip`.
