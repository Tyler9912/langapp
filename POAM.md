# LinguaRep — Plan of Action & Milestones (POAM)

**Product:** LinguaRep — conversational language learning via sentence-based spaced repetition
**Live:** https://langapp-rho.vercel.app
**Repo:** https://github.com/Tyler9912/myapp
**Last updated:** 2026-04-01

---

## Current State (as of today)

| Feature | Status |
|---------|--------|
| SM-2 spaced repetition engine | ✅ Done |
| 5 languages (ZH, JA, RU, ES, TH) | ✅ Done |
| Flip card UI + audio (TTS) | ✅ Done |
| Landing page + pricing | ✅ Done |
| Whop checkout ($9.99/mo) | ✅ Done |
| Whop OAuth membership verification | ✅ Done |
| Pro badge + card gate | ✅ Done |
| Streak tracking | ✅ Done |
| Stats dashboard + heatmap | ✅ Done |
| Security headers + sitemap + robots.txt | ✅ Done |
| Vercel Analytics | ✅ Done |
| Card content — Top 1,000 words per language | ⚠️ Partial (20–97 cards) |
| Cross-device progress sync (Neon Postgres) | ❌ Not started |
| More languages (FR, KO, DE, PT) | ❌ Not started |

---

## Phase 3 — Content Expansion (Week of April 7)

**Goal:** Expand to true Top 1,000 sentence cards per language so Pro is worth $9.99/mo.

### The card methodology (critical — do not skip)
Each card is a **complete conversational sentence** introducing **5–6 new high-frequency words**.
- Sentences must use only words from that tier or below
- Sentences must sound like real speech, not textbook phrasing
- Every sentence needs: `native`, `phonetic`, `english`, `id`, `deck_name`

### Card tiers to build

| Tier | Deck name in JSON | Target cards | New words introduced |
|------|------------------|--------------|----------------------|
| Top 100 | `easy` | ~17–20 | 100 |
| Top 500 | `intermediate` | ~80 | 500 total |
| Top 1,000 | `advanced` | ~170 | 1,000 total |

### Card JSON format

```json
{
  "easy": [
    {
      "id": "es_easy_001",
      "native": "Yo quiero comer algo bueno hoy.",
      "phonetic": "yo KYEH-roh koh-MEHR AHL-goh BWEH-noh oy",
      "english": "I want to eat something good today.",
      "deck_name": "easy"
    }
  ],
  "intermediate": [...],
  "advanced": [...]
}
```

### Action items

- [ ] **Add `intermediate` deck tier** to `src/lib/languages.ts` (alongside easy/advanced)
- [ ] **Write/source Top 100 sentences** for all 5 languages (~20 cards each)
- [ ] **Write/source Top 500 sentences** for all 5 languages (~80 cards each)
- [ ] **Write/source Top 1,000 sentences** for all 5 languages (~170 cards each)
- [ ] **Update study page difficulty picker** to show 3 tiers: Easy / Intermediate / Advanced
- [ ] **Update landing page pricing** to reflect 3 tiers
- [ ] **Verify phonetics** — confirm romanization accuracy for TH, ZH, JA cards

### Content sourcing options (pick one per language)
1. **Claude** — generate frequency-ordered sentences, verify with native speakers
2. **OpenSubtitles frequency lists** — free, conversational, subtitle-sourced
3. **Tatoeba** — open source sentence pairs, community-verified
4. **Manual curation** — slowest but highest quality

**Recommended:** Use Claude to generate sentence batches (prompt below), then verify.

#### Claude prompt template for card generation
```
Generate 20 conversational sentences in [LANGUAGE] for a language learning app.
Rules:
- Each sentence must use exactly 5-6 of these high-frequency words: [WORD LIST]
- All other words in the sentence must come from this already-learned list: [KNOWN WORDS]
- Sentences must sound like natural everyday speech, not textbook
- Provide: native script, phonetic romanization, English translation
- Output as JSON array matching this schema: {id, native, phonetic, english, deck_name}
```

---

## Phase 4 — New Languages (Week of April 14)

**Goal:** Add French and Korean first (largest untapped learner markets).

### Languages to add

| Language | Priority | Script | Why |
|----------|----------|--------|-----|
| French | 🔴 High | Latin | Largest existing learner base globally |
| Korean | 🔴 High | Hangul | K-pop/K-drama pipeline, fast-growing |
| German | 🟡 Medium | Latin | Large European market |
| Portuguese | 🟡 Medium | Latin | Brazil + Portugal, huge opportunity |
| Arabic | 🟢 Low | Arabic (RTL) | Large market but complex script/RTL layout |
| Hindi | 🟢 Low | Devanagari | 2nd most spoken, small learner market online |

### Action items

- [ ] Add `french` and `korean` to `LANGUAGES` array in `src/lib/languages.ts`
- [ ] Create `src/lib/cards/french.json` and `src/lib/cards/korean.json`
- [ ] Add BCP-47 codes to `LANG_BCP47` in study page: `fr-FR`, `ko-KR`
- [ ] Test TTS audio for both (Chrome has good coverage)
- [ ] Update landing page "5 Languages" copy to reflect new count
- [ ] Update pricing page feature list

---

## Phase 5 — Cross-Device Sync (Week of April 21)

**Goal:** Pro users can study on phone and desktop with synced progress.

### Stack
- **Neon Postgres** (via Vercel Marketplace) — stores card progress per user
- **User identity** — Whop user ID (already have it from OAuth token)
- **Migration** — on first login, import localStorage data to Postgres

### Schema

```sql
CREATE TABLE card_progress (
  user_id      TEXT NOT NULL,
  card_id      TEXT NOT NULL,
  ease_factor  REAL    DEFAULT 2.5,
  interval     INTEGER DEFAULT 1,
  reps         INTEGER DEFAULT 0,
  due_date     TEXT    NOT NULL,
  last_reviewed TEXT,
  PRIMARY KEY (user_id, card_id)
);

CREATE TABLE streak_data (
  user_id           TEXT PRIMARY KEY,
  current_streak    INTEGER DEFAULT 0,
  longest_streak    INTEGER DEFAULT 0,
  last_study_date   TEXT,
  total_days_studied INTEGER DEFAULT 0
);
```

### Action items

- [ ] Add Neon Postgres via Vercel Marketplace (auto-provisions `DATABASE_URL`)
- [ ] Install `@neondatabase/serverless`
- [ ] Create `/api/progress/sync` route — POST bulk upsert on session end
- [ ] Create `/api/progress/load` route — GET all progress for user on mount
- [ ] Update study page to call sync API after each session (not each card — batched)
- [ ] Update streak to sync to Postgres daily
- [ ] Add localStorage → Postgres migration on first Pro login
- [ ] Gate Postgres sync behind `isPro` check (free users stay on localStorage)

---

## Phase 6 — Polish & Retention (Ongoing)

### UX improvements
- [ ] **Onboarding flow** — first-time user sees a 3-step explainer before cards
- [ ] **Empty state** — when all cards are due tomorrow, show "Come back tomorrow + streak reminder"
- [ ] **Daily reminder** — email or push notification "You have X cards due today" (Resend for email)
- [ ] **Card preview on language picker** — show a sample card before committing to a language
- [ ] **Mobile PWA** — add `manifest.json` and service worker so it installs on phone home screen

### Marketing angles to test
- [ ] TikTok demo — show a card flip sequence, native audio, then the phrase used in real conversation
- [ ] "I learned 100 Thai words in 2 weeks" personal story content
- [ ] Target r/languagelearning, r/LearnJapanese, r/learnspanish subreddits
- [ ] SEO — `/blog/learn-thai-words` style pages (generated from card content)

### Monetization expansion
- [ ] **Annual plan** — $79.99/yr (saves ~33%), reduces churn
- [ ] **Lifetime deal** — $149 one-time (good for launch spike on AppSumo)
- [ ] **Language packs** — sell individual languages at lower price point ($4.99/mo)

---

## Immediate next session checklist (Week of April 7)

When you come back, do these in order:

1. `[ ]` Tell Claude: "expand card content — Top 100 sentences for all 5 languages"
2. `[ ]` Review generated sentences with a native speaker or Google Translate sanity check
3. `[ ]` Add `intermediate` deck tier to the app (3 difficulty buttons instead of 2)
4. `[ ]` Test full user flow: landing → checkout → OAuth connect → Pro badge → all cards
5. `[ ]` Set up Whop post-purchase email (inside Whop dashboard) pointing to the app
6. `[ ]` Post one piece of content showing the app in action

---

## Deploy reminder

Every time you make changes:
```bash
cd C:\langapp
bash deploy.sh
```

This builds, deploys to Vercel, and updates both URLs:
- https://langapp-rho.vercel.app
- https://bisfoodservice.vercel.app
