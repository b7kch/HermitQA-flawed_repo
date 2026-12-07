# hermitqa-mock-notes (CampusNotes)

> **INTENTIONALLY VULNERABLE.** A small Express notes app with planted flaws, built only to benchmark
> [HermitQA](https://hermitqa.vercel.app/). Never deploy it or expose it to a network. The API key in
> `config.js` is fake.

## Run

```text
npm ci
npm start            # http://localhost:4000 (set PORT to change)
```

## What is planted

See `MOCK_EXPECTATIONS.md` for the seven planted items and what HermitQA is expected to report for each
(including one expected miss and one expected false alarm).
