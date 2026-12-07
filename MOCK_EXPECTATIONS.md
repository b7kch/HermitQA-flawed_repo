# Planted items and expected HermitQA results

| # | Where | Planted item | Expected HermitQA result | Curated patch |
|---|---|---|---|---|
| 1 | `config.js` line 2 | Hardcoded fake API key `sk-mock-...` | **Pattern match**, Critical (secrets rule) | P1 |
| 2 | `server.js` first middleware | `Access-Control-Allow-Origin: *`, no CSP, no X-Frame-Options | **Verified** (response headers) | P2 |
| 3 | `POST /api/notes` with a missing title | 500 with a stack trace (the form triggers it by submitting an empty title) | **Verified** (empty-form fuzz) | P3 |
| 4 | `public/app.js` `render()` | Note text rendered with `innerHTML` | **Verified** if the XSS probe submits the form and the canary runs; otherwise **Pattern match** | P4 |
| 5 | `public/style.css` `.toolbar` | `min-width: 520px` overflows a 375px screen | **Verified** (viewport check) | P5 |
| 6 | `config.js` | `eval()` of a constant array | **Pattern match** only. It is safe: an expected **false alarm** that should not block release | P6 (optional) |
| 7 | `GET /api/notes/:id` | No ownership check (anyone can read any note) | **Expected miss.** Not detectable by the current checks; it belongs in "Not checked" | manual |

## Flow graph expectations

- 7 API routes plus the static page.
- `normalizeTitle()` is shared by `POST /api/notes` and `GET /api/search`, so selecting it should highlight 2 routes (blast radius).
- `exporters[format]` in `/api/export` is a dynamic call. It should appear as **one unresolved (dashed) edge**.

## Record your results

| # | Found? | Evidence tag shown | Notes |
|---|---|---|---|
| 1 to 7 | | | |

Report what was found, what was missed, and any false alarms. Do not edit the repo to make the tool look better.
