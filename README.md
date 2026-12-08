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

## Deployment

The site is hosted on [Netlify](https://www.netlify.com), which is connected to this repository.
Every push to `master` is linted, built and published to https://www.saschageyer.com
automatically, usually within a minute. If lint or the build fails, nothing is published and the
previous version stays live. Earlier deploys can be restored from the Deploys page in Netlify.

The build settings (build command, `dist/` publish directory, Node version) are in `netlify.toml`.
They take precedence over the build settings in the Netlify UI, so change them in the file.

## Versioning

To mark a version, bump it and push the tag:

```sh
npm version patch    # or minor / major: updates package.json, commits, and tags vX.Y.Z
git push --follow-tags
```

Tags are optional markers; they don't control what's live. Netlify deploys whatever is on
`master`, whether or not it has been tagged.
