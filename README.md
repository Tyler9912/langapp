# LinguaRep

Language learning SaaS using SM-2 spaced repetition. Study the most common words in 5 languages with flashcards that adapt to how well you know each one.

**Live:** https://langapp-rho.vercel.app
**GitHub:** https://github.com/Tyler9912/myapp

---

## Stack

- Next.js 16 (App Router, Turbopack)
- Tailwind CSS v4
- TypeScript
- Vercel (hosting + analytics)
- localStorage (free tier progress)
- Web Speech API (TTS audio per language)

---

## Languages

| Language | Easy deck | Advanced deck |
|----------|-----------|---------------|
| Chinese (Mandarin) | 20 cards | 97 cards |
| Japanese | 20 cards | 50 cards |
| Russian | 20 cards | 95 cards |
| Spanish | 20 cards | 50 cards |
| Thai | 20 cards | 87 cards |

---

## How it works

Cards use the **SM-2 algorithm** — the same one behind Anki. After each card you rate your recall (Again / Hard / Good / Easy). The algorithm adjusts the interval before you see that card again. Cards you struggle with come back sooner; cards you know get spaced out over weeks.

All logic lives in `src/lib/sm2.ts`. Card data is static JSON in `src/lib/cards/`.

---

## Local development

```bash
npm install
npm run dev
# → http://localhost:3000
```

Deploy:

```bash
bash deploy.sh
```

This builds, deploys to Vercel production, and updates both `langapp-rho.vercel.app` and `bisfoodservice.vercel.app`.

---

## Project structure

```
src/
  app/
    page.tsx          # Landing / marketing page
    study/
      page.tsx        # Full study UI (language picker → flashcard session)
      layout.tsx      # Study page metadata
    layout.tsx        # Root layout (Analytics, favicon, OG)
    globals.css       # Tailwind v4 + flip card CSS
    not-found.tsx     # Styled 404
    sitemap.ts        # Auto-generated sitemap
  lib/
    sm2.ts            # SM-2 spaced repetition algorithm
    languages.ts      # Language metadata + card loader
    cards/
      chinese.json
      japanese.json
      russian.json
      spanish.json
      thai.json
```

---

## Pricing model

| Tier | Price | Access |
|------|-------|--------|
| Free | $0 | 10 preview cards per language, progress in browser |
| Pro | $9.99/mo | All cards, all languages, progress synced across devices |

Subscription via **Whop** (account pending). Wire in the checkout URL at `src/app/page.tsx:164`.

---

## Roadmap

### To charge ethically (do these first)
- [ ] Expand to true Top 1,000 words per language (currently 50–97)
- [ ] Add Whop subscription gating (replace `FREE_LIMIT` constant)
- [ ] Cross-device sync via Neon Postgres (Pro tier)
- [ ] Daily streak tracking
- [ ] Progress stats dashboard (cards learned, accuracy, streak)

### Growth
- [ ] Add French, German, Korean, Portuguese
- [ ] PWA / installable on mobile
- [ ] Sentence-mode cards (not just vocabulary)
- [ ] Example sentences on card back
- [ ] User accounts (email/password or OAuth)

---

## SM-2 algorithm notes

Ratings map to quality scores internally:

| Button | Score | Effect |
|--------|-------|--------|
| Again | 1 | Reset interval to 1 day |
| Hard | 2 | Short interval, ease factor drops |
| Good | 3 | Normal progression |
| Easy | 4 | Longer interval, ease factor rises |

Ease factor is clamped between 1.3 and 4.0. Due dates are ISO strings stored in localStorage under `linguarep_progress`.
