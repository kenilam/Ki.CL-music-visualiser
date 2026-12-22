# Ki.CL-music-visualiser

The Music Visualizer experiment on [ki-cl.com](https://ki-cl.com). A radio for slow music, drawn as it plays: 166
public-domain lo-fi tracks, chosen at random one after another, and the whole viewport is a generative picture that
answers the sound and reshapes itself as a track moves through its sections.

It is a federated remote that Ki.CL places on the site, served by a small service of its own that also streams the
tracks. It never knows where: the service answers at its own root, and the pages link to each other relative to where
they're placed.

## Running it

```bash
make start         # first run: copies .env.template to .env and stops; fill in every value, then run it again
make run.server    # the service on MUSIC_VISUALISER_SERVER_PORT: the built remote at /client, the tracks at /files
make test          # the clip's file name and type
```

`make start` runs the page on `PORT` once `.env` is filled in. `.env.template` lists every name, and `CLAUDE.md` says what each one is. On its own dev server the page gets the tracks from this repo's service at `KICL_MUSIC_VISUALISER_URL`, which reads the bucket with your own gcloud credentials (`gcloud auth application-default login`).

## Routes

`/:group/:type/:id/play`, relative to wherever the host places the page. There is one group, `open-lofi`; a type is one
of its ten categories; a track is one file.

- the index links to a track drawn at random;
- a group's index goes to its first type, and a type's index to one of its tracks, drawn at random;
- a track's route is its gate: title, category, and a link to its `/play`;
- `/play` renders nothing of its own. The track reads it with `useMatch` and sounds while it matches;
- anything else goes back to its parent.

The URL is the source of truth for what is playing. Pause is a link to the gate, skip a link to the next track's
`/play`, and the end of a track goes to the same place, so back and forward move between tracks and the address bar is
always a link to the piece. A `/play` link opened cold, before any interaction, goes back to the gate, whose play link
is the gesture the browser needs. Every link builds on where the host placed the page (`Client/src/client/context`).

## What is built

```
Client/src/
  constants.ts         route params, the class root, the volume's storage key
  spec.ts              the scenes and the shape of the audio features
  features.ts          energy, bands, centroid, flux, onsets, smoothed
  files.ts             where the tracks are, relative to this code
  context/             what the page and the preview share
    catalog/
      index.ts         the station: find a track, draw one at random
      catalog.ts       the collection's catalog.json as data; regenerate with it
      upload.sh        puts the release in the bucket at music-visualiser/
    visualiser/        the canvas and everything that draws it
      use-stage.ts     the frame loop; the per-track seed and warmth
      director.ts      which scene, and when to move to the next
      shader.ts        fourteen scenes in one fragment shader
      renderer.ts      program, quad, uniforms
      palette.ts       inks and paper read off the canvas's custom properties
  client/              exposed as ./client: MusicVisualiser, its routes
    context/           where the host placed it, the links built on that, and the back link
    use-names.ts       a track's title and its category's name
    home/              title, lede, a link to a random track, how it was made
    group/
      type/
        track/
          context/     the track the URL names, its audio and the picture's canvas
          play/        /play: an outlet, matched by the track
          article/     the picture, and the gate or the player over it
  preview/             exposed as ./preview: the picture with nothing playing
  app.tsx              the page this repo serves on its own, around the remote
  session/             the page's session check, and its renewals and ended notice
Server/
  index.ts             the built remote at /client, the tracks at /files
  storage/             the bucket, and a handler that answers byte ranges
```

## How the pieces fit

- **audio-context.** Two effects follow the URL. `:id` makes an `<audio>`
  element for the file at `files/<id>.mp3`, so it starts loading on the
  gate. `/play` builds the graph on first use
  (element, then a gain per track, the analyzer, the master volume), lets
  the context run, and plays; leaving `/play` pauses. The controls it
  returns - `play`, `stop`, `skip`, `loading`, `playing`, `value` for the
  volume - only navigate or read state. `elapsed` and `duration` come from
  the element's `timeupdate` and `durationchange` events, and `seek` is the
  one control that doesn't navigate: it moves the element's `currentTime`.
  The progress row above the buttons shows them with a slider. The next track
  is drawn when this one is named, so skip can be a plain link.
- **Crossfade.** On a skip the old track plays on at full volume while the
  new one buffers. When the new one fires `playing`, the two cross over
  three seconds and the old one is dropped.
- **Clip.** The clip button records ten seconds of the canvas and the track
  with `MediaRecorder` and saves the file, mp4 where the browser records it
  and webm otherwise. The sound is taken before the master volume, so a clip
  is not quiet because the slider is down. Pausing mid-clip saves what was
  recorded. The button is not shown where the browser cannot record a canvas.
- **Open Lo-Fi.** 166 lo-fi tracks in ten categories, released to the
  public domain (CC0) by Bilal Tahir at <https://github.com/btahir/open-lofi>,
  generated with Suno. This unit's service streams them from its own
  prefix in the bucket, `music-visualiser/`, at `/files/<name>`, with byte
  ranges, since Safari asks for audio in parts. The host puts that on the
  page's origin, so the analyzer may read them, and the client reaches it
  relative to its own code (`Client/src/files.ts`). `upload.sh` puts the
  release in the bucket; `catalog.ts` is compiled in from the collection's
  `catalog.json`.
- **Visualizer.** Knows nothing about the track but when it changes. It
  makes its own randomness: the director draws each scene from any not
  shown lately, and each track gets a new camera seed and warmth.
- **Features.** Per frame from the analyzer, then smoothed three ways. Fast
  drives motion, medium sets the onset threshold, slow describes the section.
- **Director.** Cuts to a new scene when a track starts, when the slow
  features drift far enough from where the scene began (a new section), or
  after a maximum dwell of 38 seconds. Never before 24 seconds, so a scene
  lasts about thirty on average, and it waits a couple of seconds for an
  onset so the cut lands on a note. Crossfade is six seconds, and the last
  four scenes shown are not drawn again.
- **Scenes.** Fourteen, all in one shader:

  | Scene | What it draws |
  | --- | --- |
  | `pools` | Drifting ellipses of ink. The bass swells them. |
  | `clouds` | Cloud shapes drifting sideways, light at the edges and dark underneath. |
  | `rings` | A ring from the center for each onset. |
  | `bars` | The spectrum as mirrored columns. |
  | `halo` | The spectrum around a circle. |
  | `wave` | Lines summed from six bands, so they swell without jitter. |
  | `tunnel` | Rings receding to a wandering point, with walls lit by the spectrum. |
  | `kaleidoscope` | Six mirrored wedges of warped noise. |
  | `stars` | Three drifting layers of points, each following one band. |
  | `terrain` | Ridges one behind another, raised by the spectrum. |
  | `hive` | A hexagonal tiling of nested hexagons, with the inks spiralling out in arms. |
  | `orb` | A ray-marched sphere, its surface crumpled by 3D noise and drawn as a mesh. The camera orbits it in perspective and the far side shows through. The bass scales it and the energy brightens it. |
  | `bloom` | A dark core with a bright rim, a translucent petal of every ink pushed out by the spectrum, spokes as long as their band, two wandering loops, dust in the core and fine-lined sheets at the edges. |
  | `mandala` | Rings of six mirrored petals drifting outward from a small star, each ring a larger version of the one inside it. Each petal is a thick outline around a thin line and a stack of chevrons pointing at the center. The bass thickens the outlines and the spectrum thickens the chevrons at each radius. |

  Every scene but `pools` and `rings` sits under a slow camera: a spin, a
  sway, a zoom in and out and a drift, each scene taking as much of each as
  suits it. A seed drawn per track sets the camera's phase, so each track
  moves differently. The spectrum reaches the scenes as a 128-band texture,
  each band eased and shown against its own recent peak. Color is inks over
  paper in Oklab with a light ordered dither, matching the home background.
  The palette comes from custom properties in `visualiser/styles.scss`, per
  theme.
- **Gate and controls.** The gate's play link is the one gesture the
  browser needs before audio may start. On `/play`: title, category,
  attribution, pause, skip, copy link, volume; the first three are links.
  Space pauses, `n` or right arrow skips. The chrome fades after four idle
  seconds once the track sounds, returns on any movement, and stays up
  while a track loads; the controls stay hittable while faded. Volume
  persists in `localStorage`. Reduced motion holds the
  field still and draws a couple of frames a second.

## Words

`Client/src/locales/en-US/music-visualiser.json`, sent to Ki.CL-i18n by the `Words` step before each deploy, and by
`make words` to the local service. `experiment` and `description` are the name and the one-line description; Ki.CL
reads both from this namespace for its cards and link previews, so those two keys are part of this unit's public
contract, like its exposed modules. `summary` is part of it too, a paragraph Ki.CL writes for a reader that can't run the page. Neither has a number
in it, since the host can't fill one in; the page's own `banner` line counts the scenes and the tracks.

## Where the music comes from

The tracks are Open Lo-Fi, streamed by this unit's own service. An `<audio>`
element plays almost anything, but the Web Audio analyzer can only read a
stream whose server sends `Access-Control-Allow-Origin`, or one proxied
through our own origin, so the music has to be hosted here or come from a
service that allows it.

The rest is research from September 2026 into the services that do. None of
them is in use. If the catalog needs to grow, these are the two to try, in
order:

1. **Audius**. Free, open API, no key needed to read or stream. Base
   `https://api.audius.co/v1`, pass `app_name`. Endpoints for search,
   trending, playlists, and a stream endpoint that redirects to an MP3 with
   range support. Catalog is independent artists, not Creative Commons;
   fine for playback. Hosting is decentralised, so expect the odd slow node.
2. **Jamendo**. Free for non-commercial use, needs a `client_id` from the
   developer portal, 35,000 requests a month. Returns MP3 URLs per track and
   the license field. The terms require showing attribution and the license
   in the UI. CORS on the audio host is undocumented.

Usable but second tier: Internet Archive (huge free catalog, hotlinking
allowed, but no CORS on search and inconsistent on downloads), Openverse
(discovery only, files live elsewhere), ccMixter (CORS undocumented).

Ruled out: SomaFM (terms forbid third-party embedding, even non-commercial),
Free Music Archive (API shut down, hotlinking prohibited), radio-browser.info
streams (third-party Icecast, no CORS), Spotify, Deezer and Apple (previews
only, terms).

## Release

A merge into `develop` runs `cloudbuild.yaml` on the `ki-cl-music-visualiser-develop` trigger, which deploys
`ki-cl-music-visualiser-dev`. The Release workflow fast-forwards `main` to `develop`, and `ki-cl-music-visualiser-main`
deploys `ki-cl-music-visualiser`. Each build then sends its
English (`Words`) and deploys. Both services read the tracks from the bucket in `GOOGLE_STORAGE_BUCKET_ID`, so their
service account needs to read it.

The `Words` step runs `scripts/words.mjs`, which sends `Client/src/locales` to Ki.CL-i18n before the deploy. Dev's
Ki.CL-i18n translates what's new at once, and production's copies dev's translations, so a change reaches dev first. A
failed send doesn't stop the deploy, and the nightly run fills in what's missing. Locally, `make words` sends the same
files to `KICL_I18N_URL` in `.env`, and `make words.prune` removes keys the code no longer reads.

## License

MIT
