# Deployment

## Where the galleries appear

Visitors see this repo's galleries on Cabinet of Curiosities. Pushing here
does **not** change that site: Cabinet publishes one chosen commit of this
repo, and only the files it has listed.

| Folder here | Address on `cabinetofcuriosities.in` |
|---|---|
| `ssd-creative-coding-2025-26/` | `/teaching/ssd-creative-coding-2025-26/` |
| `ssd-creative-coding-2024-25/` | `/teaching/ssd-creative-coding-2024-25/` |
| `ssd-creative-coding-2023-24/` | `/teaching/ssd-creative-coding-2023-24/` |
| `ssd-emergent-tech-2026-27/` | `/teaching/ssd-emergent-tech-2026-27/` |
| `shared/` | `/teaching/shared/` (p5 libraries, no page) |

`ssd-emergent-tech-2024-25/` and this repo's root landing page are not on
Cabinet. Cabinet's own Teaching page is the hub there.

## How Cabinet picks up a change

Two places in the Cabinet repo control it:

- `content/external-repos.tsv`: one row per folder above, each with the
  commit it is pinned to.
- `content/external-allowlists/<id>.txt`: the files that may be published.
  A new, renamed or removed file here needs its line changed there.

To publish:

1. Commit and push here.
2. In Cabinet, move the pins (below). The command reports new, missing and
   changed files; update the allowlists to match.
3. Run Cabinet's `npm run build` and check the pages.
4. Commit and push Cabinet. Cloudflare then builds and deploys it.

```sh
npm run update-externals -- --only ssd-creative-coding-2025-26,ssd-creative-coding-2024-25,ssd-creative-coding-2023-24,ssd-shared
```

**Move those four pins together.** The three Creative Coding galleries load
p5 from `../../shared/libs/`, so a gallery pinned to a commit that doesn't
match the shared folder can break. Emergent Technology has its own p5 and its
own pin.

Full reference: Cabinet's `DEPLOYMENT.md`, section 3.

## GitHub Pages

A second copy is served at <https://jesmehta.github.io/SSD_Student_Work/>. It
includes the root landing page. Cabinet does not depend on it.

## History

- Until 2026-09-04 this repo was a single gallery at its root, served at
  `/teaching/ssd-creative-coding/`. The move to one folder per gallery needed
  a matching change in Cabinet, and this file carried a "do not push `main`"
  warning until that was made. The warning no longer applies.
- Until October 2026 Cabinet's GitHub Actions workflow copied this repo whole
  on every deploy. Cloudflare builds with pinned commits and allowlists
  replaced it.
- 2026-12-30: Emergent Technology 2026-27 mounted on Cabinet.
- 2026-12-31: `shared/` mounted for the common p5 libraries.
