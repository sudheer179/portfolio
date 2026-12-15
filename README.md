# Sudheer Rao Pulluri · Portfolio

Personal portfolio site, live at https://sudheer179.github.io/portfolio/

Static files only, no build step: GitHub Pages serves them as they are.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | The portfolio page. All of its styles are in one `<style>` block in the head (kept inline on purpose: a separate stylesheet doubled the time to first paint on phones). |
| `js/site.js` | All behaviour for the portfolio page (theme, menu, orbit, Orbi chat, tour, command menu, case studies, Playful mode). Loaded with `defer`. |
| `park.html` | Sudheer's Tech Park, the playful amusement-park tour linked from the Welcome tab. |
| `404.html` | Custom "page not found" page. |
| `icons/` | Technology logos from [Devicon](https://devicon.dev) (MIT licence, see `icons/LICENSE-devicon.txt`), optimised with SVGO. The logos belong to their respective projects. |
| `img/` | Saved project screenshots used as previews. |
| `fonts/` | Self-hosted Syne, Plus Jakarta Sans and Fredoka (SIL Open Font License). |

## Keeping it fresh

- St. Jude and Intermountain cards try a live screenshot from the mshots service first, so they update on their own. The saved images in `img/` are the fallback.
- Shake Shack blocks screenshot services, so `img/shakeshack.webp` is a saved screenshot. Retake it (and the two fallbacks) every few months: 800×500, WebP.
