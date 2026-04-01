# LinguaRep

**Conversational language learning through sentence-based spaced repetition.**

Learn the most common words in any language — not as isolated flashcards, but inside real sentences. See the native script, read the phonetic pronunciation, hear it spoken aloud, flip to the English. The SM-2 algorithm schedules each sentence to come back right before you'd forget it.

**Live:** https://langapp-rho.vercel.app
**GitHub:** https://github.com/Tyler9912/myapp

---

## The Method

Most language apps teach words in isolation. You memorize "水 = water" and forget it in a week because you never saw it used.

LinguaRep teaches words in conversational sentences. Each card is a complete, natural phrase from everyday speech. Each sentence introduces **5–6 new high-frequency words at once**, all in the context they're actually used. You're not learning vocabulary — you're learning how to say real things.

### Why sentences over isolated words

- A word you've seen in a sentence is 3–5x more likely to be retained
- You learn word order, grammar patterns, and pronunciation simultaneously
- Every card teaches you something you can immediately use in conversation
- Sentences from the top 1,000 words cover ~80–85% of everyday speech

### The frequency model

Cards are built from the most common words in each language, ordered by frequency. Sentences progress from the most-used words outward. By the time you finish a tier, every word you've learned has appeared in at least one natural conversational sentence.

| Tier | Cards (approx) | Words covered | % of casual conversation |
|------|---------------|---------------|--------------------------|
| Top 100 | ~17–20 | 100 | ~50% |
| Top 500 | ~80 | 500 | ~70% |
| Top 1,000 | ~170 | 1,000 | ~80–85% |
| Top 2,000 | ~340 | 2,000 | ~90% |
| Top 3,000–5,000 | ~600–900 | 3,000–5,000 | ~95% |
| Top 8,000–10,000 | ~1,500+ | 8,000–10,000 | ~98%+ |
| Top 15,000–20,000+ | ~3,000+ | 15,000–20,000 | Near-native |

### The spaced repetition layer

Every card has its own SM-2 state: ease factor, interval, due date. After reviewing a sentence, you rate your recall:

| Rating | Meaning | Next review |
|--------|---------|-------------|
| Again | Didn't know it | < 1 day |
| Hard | Knew it with difficulty | ~1 day |
| Good | Knew it clearly | ~6 days |
| Easy | Knew it instantly | ~10 days+ |

The algorithm widens the interval when you know a card well and shrinks it when you struggle. Over time, the cards you know drift toward monthly reviews while new/hard cards stay frequent. This is how you can learn 1,000 words in a fraction of the time it takes with traditional study.

---

## Scaling plan

### Phase 1 — Foundation (current)
- 5 languages: Chinese (Mandarin), Japanese, Russian, Spanish, Thai
- Top 100 words per language (~20 sentence cards)
- Free tier: 10 preview cards per language
- Pro tier: $9.99/mo (full access, all languages)
- localStorage progress (no account needed for free tier)

### Phase 2 — Monetization ✅ DONE
- [x] Whop checkout button wired (`plan_GK7p2zHt1GmbD`)
- [x] Whop OAuth flow — after purchase, "Already paid? Connect →" links account
- [x] `/api/whop/callback` — exchanges OAuth code, verifies membership, sets cookie
- [x] `/api/whop/verify` — re-validates on every study page load
- [x] Pro badge in nav, full card access unlocked for verified members
- [ ] Streak tracking (daily review chain)
- [ ] Stats dashboard (cards learned, accuracy, streak, days until next review)
- [ ] Neon Postgres for cross-device progress sync (Pro feature)

### Phase 3 — Language expansion
- [ ] Expand all 5 languages to Top 500 words (~80 sentence cards each)
- [ ] Expand to Top 1,000 words (~170 sentence cards each)
- [ ] Add French, German, Korean, Portuguese, Arabic, Italian
- [ ] Optimize sentences — ensure natural conversational tone, not textbook phrasing

### Phase 4 — Beyond 1,000
- [ ] Top 2,000 words (sentences introduce words not seen in Tier 1–3)
- [ ] Sentences at this level are constructed so no previously learned word is wasted
- [ ] Difficulty tiers unlock sequentially — you start Tier 2 after completing Tier 1

### Phase 5 — Scale
- [ ] Top 3,000–5,000 (near-conversational fluency)
- [ ] Top 8,000–10,000 (can watch TV, read news)
- [ ] Reading mode (longer passages using only learned vocabulary)
- [ ] Speaking mode (record yourself, compare to TTS)

---

## Monetization strategy

The frequency curve does the selling. Once a user learns 100 words and can understand ~50% of a casual conversation, they *feel* it working. That's when they convert to Pro to unlock the next tier.

| Tier | Gate | Price |
|------|------|-------|
| Free | 10 preview cards | $0 |
| Pro | Top 100 + Top 500 + Top 1,000, all languages | $9.99/mo |
| Future | Top 2,000+ (once built) | Same plan or higher tier |

---

## Stack

- **Next.js 16** (App Router, Turbopack)
- **Tailwind CSS v4**
- **TypeScript**
- **Vercel** (hosting + analytics + deployment)
- **localStorage** (free tier progress persistence)
- **Web Speech API** (TTS audio, language-specific voice per card)
- **SM-2 algorithm** (`src/lib/sm2.ts`) — ease factor, interval, reps, due date

---

## Project structure

```
src/
  app/
    page.tsx            # Landing / marketing page
    study/
      page.tsx          # Study UI: language picker → difficulty → flashcard session
      layout.tsx        # Study page SEO metadata
    layout.tsx          # Root layout: Analytics, favicon, OG tags
    globals.css         # Tailwind v4 import + flip card CSS + focus styles
    not-found.tsx       # Styled 404 page
    sitemap.ts          # Auto-generated sitemap.xml
  lib/
    sm2.ts              # SM-2 spaced repetition algorithm
    languages.ts        # Language metadata + card loader
    cards/
      chinese.json      # { easy: FlashCard[], advanced: FlashCard[] }
      japanese.json
      russian.json
      spanish.json
      thai.json
```

### FlashCard shape

```ts
interface FlashCard {
  id: string;        // unique identifier
  native: string;    // text in the native script (Thai, Kanji, Cyrillic, etc.)
  english: string;   // English translation
  phonetic: string;  // romanized pronunciation (Pinyin, Romaji, etc.)
  deck_name: string; // e.g. "easy" or "advanced"
}
```

---

## Local development

```bash
npm install
npm run dev       # → http://localhost:3000
```

### Deploy to production

```bash
bash deploy.sh
```

Builds, deploys to Vercel, and updates both `langapp-rho.vercel.app` and `bisfoodservice.vercel.app`.

---

## Audio (TTS)

The "Hear it" button uses the browser's built-in Web Speech API with language-specific BCP-47 voice codes:

| Language | Voice code |
|----------|-----------|
| Chinese (Mandarin) | `zh-CN` |
| Japanese | `ja-JP` |
| Russian | `ru-RU` |
| Spanish | `es-ES` |
| Thai | `th-TH` |

No API keys, no costs. Works in Chrome, Edge, and most modern browsers. Voice quality depends on the OS having the language pack installed.

---

## Legal

The SM-2 algorithm was published by Piotr Woźniak in 1987. It is not patented and has been in the public domain for decades. Duolingo, Memrise, and hundreds of other apps use spaced repetition freely. LinguaRep does not copy any content from Anki or any other product.
