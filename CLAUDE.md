# CLAUDE.md

Ki.CL-music-visualiser is the Music Visualizer experiment, moved out of the Ki.CL host: the `music-visualiser` remote that Ki.CL places on the site, and the small service that serves it and streams its tracks. It has no API. Nothing here knows where it sits: the service answers at its own root (`/client`, `/files`), and Ki.CL strips its own prefix before forwarding. The rules in `Ki.CL/CLAUDE.md` apply here too. The plan is step 8 in `federation-plan.md` at the root of the workspace; the experiment's own design is in `README.md`.

## Commands

```bash
make start            # first run: copies .env.template, installs, runs the standalone page
make run              # the standalone page on PORT (3800)
make run.server       # the service on MUSIC_VISUALISER_SERVER_PORT (3801)
make test             # node:test through tsx
make words            # this repo's English to the local Ki.CL-i18n at I18N_URL; words.prune removes keys the code no longer reads
make typecheck        # both workspaces
make lint
```

## Server

- `Server/index.ts` serves the built remote at `/client`, sending the `.br` or `.gz` the build wrote beside each file (`Server/precompressed.ts`). Hashed assets are cached for a year, the rest revalidated.
- `/files/:name` streams a track from `music-visualiser/` in the bucket named by `GOOGLE_STORAGE_BUCKET_ID`, with byte ranges (`Server/storage`). The tracks keep the collection's file names and are cached for good.
- It stays private behind Cloud Run's invoker check, and `cloudbuild.yaml` stops a deploy that grants `allUsers`.

## Client

- `Client/src/client`, exposed as `./client`: `MusicVisualiser`, with routes relative to wherever the host places it. `client/context` works out that place from the route, and every link between its pages builds on it; a redirect that only goes up is a relative `..`. The back link is what the nearest parent route's `handle.back` returns, the way React Router builds breadcrumbs.
- `Client/src/preview`, exposed as `./preview`: `Preview`, the picture with nothing playing, for the pages that list the experiment. Ki.CL loads both by these names.
- `Client/src/files.ts`: where the tracks are, relative to the built code, so the page never names its address on the site.
- `Client/src/standalone`: the page this repo serves on its own, at the site's root, with its own session gate and Apollo client for the language switcher, set up with Ki.CL-i18n's backend.
- Words: `Client/src/locales/en-US/music-visualiser.json`, sent to Ki.CL-i18n by the `Words` step before each deploy, and by `make words` to the local service. Every part names the namespace, `useTranslation('music-visualiser')`, because inside Ki.CL the default namespace is the host's. `experiment` and `description` are read by Ki.CL for its cards and link previews, so they are part of this unit's public contract.
