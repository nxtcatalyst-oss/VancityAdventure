# New Website Image Placement

Audit date: 2026-06-11  
Project: `/Volumes/NxtCat-dr/NxtCat-Agentics (DOE)/VanCityAdv`

## Placement Strategy

The new Next.js site already defines clear canonical paths under `public/images/`.
Curated legacy assets were copied into those expected paths, while the complete
`_legacy-current-site/` archive remains untouched.

This gives components simple, stable URLs and preserves the original audit trail.

## Completed Placements

| New-site role | Destination | Legacy source |
|---|---|---|
| Daryl homepage card | `images/crew/daryl.jpg` | Existing `daryl-portrait.jpg` |
| Daryl about portrait | `images/crew/daryl-portrait.jpg` | Existing local image |
| Cayden homepage card | `images/crew/cayden.jpg` | `crew/2024-08-21--img-4185-live.jpg` |
| Cayden about portrait | `images/crew/cayden-portrait.jpg` | `crew/2024-08-21--img-4185-live.jpg` |
| Tosha homepage/about | `images/crew/tosha.jpg` | Existing local image |
| About waterfall hero | `images/truck/hero-waterfall.jpg` | `media-library/2024-06-17--img-7766.jpg` |
| Build wide hero | `images/truck/side-profile.jpg` | `media-library/2025-06-28--img-9738.jpg` |
| Build current/after | `images/truck/after.jpg` | `media-library/2025-06-28--img-8416-2.jpg` |
| Homepage wilderness panel | `images/backgrounds/bc-wilderness.jpg` | `media-library/2023-10-04--dji-0436.jpg` |
| Do Epic Shit hat | `images/products/do-epic-shit-hat.jpg` | `products/2023-06-14--img-6069-e1686756375791.jpg` |
| Vancity logo tee | `images/products/logo-tee.jpg` | `homepage/2023-05-10--800-13.jpg` |
| Tosha sticker pack | `images/products/tosha-sticker-pack.jpg` | `products/2020-11-07--stickers1.jpg` |
| BC Backroads fallback | `images/adventures/bc-backroads.jpg` | `media-library/2023-10-04--dji-0444.jpg` |
| Oregon fallback | `images/adventures/oregon.jpg` | `blog/2024/08/2024-07-22--shipwreck.jpg` |
| Utah fallback | `images/adventures/utah.jpg` | `blog/2025/02/2024-08-21--img-3850.jpg` |
| Jamaica fallback | `images/adventures/jamaica.jpg` | `blog/2024/01/2024-01-31--jamaica3.jpg` |
| Costa Rica fallback | `images/adventures/costa-rica.jpg` | `blog/2026/04/2026-02-19--template-7.jpg` |
| Dominican Republic fallback | `images/adventures/dominican-republic.jpg` | Dominican Republic beach asset |
| Homepage social preview | `og/home.jpg` | Homepage truck/shipwreck photo |
| About social preview | `og/about.jpg` | About waterfall hero |

Thirteen verified sponsor logos were normalized to valid PNG files and placed in
`public/images/sponsors/`. `Auxbeam` remains text-only because no verified Auxbeam logo
was present in the audited media library.

## Remaining Gaps

| Missing path | Recommendation |
|---|---|
| `images/truck/before.jpg` | Obtain an actual stock/pre-build 2020 RAM photo. Do not substitute a current built-truck image. |
| `images/adventures/cariboo.jpg` | Select a confirmed Cariboo trip image or YouTube thumbnail. |
| `images/adventures/saskatchewan.jpg` | Select a confirmed Saskatchewan trip image or YouTube thumbnail. |
| `images/adventures/mexico.jpg` | Select a confirmed Cancun/Tulum image. |
| `images/adventures/iceland.jpg` | Select a confirmed Iceland image. |
| `images/sponsors/auxbeam.png` | Request the official logo asset from Auxbeam or the site owner. |
| `og/adventures.jpg` | Design a branded 1200x630 social card once adventure content is finalized. |
| `og/our-build.jpg` | Design a branded 1200x630 social card using the final build hero. |
| `og/community.jpg` | Design a branded 1200x630 social card once community content is finalized. |

## Notes

- The homepage hero uses `public/videos/HeroLoop.mp4`; no still image replacement was needed.
- The current primary Vancity logo was already correctly installed as `public/logo.png`.
- The build page deliberately retains its fallback for the missing before image.
- Adventure map images are fallback assets; real YouTube thumbnails take priority when
  valid YouTube IDs are configured.
- Production build passed after this placement pass.
