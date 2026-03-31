/**
 * Language metadata and card loader.
 * Cards are stored as static JSON files in src/lib/cards/
 */

export interface FlashCard {
  id: string;
  native: string;
  english: string;
  phonetic: string | null;
  deck_name: string;
}

export interface LanguageMeta {
  code: string;        // e.g. "chinese"
  label: string;       // e.g. "Chinese (Mandarin)"
  flag: string;        // emoji flag
  script: string;      // e.g. "Simplified Chinese"
  easyCount: number;
  advancedCount: number;
}

export const LANGUAGES: LanguageMeta[] = [
  { code: 'chinese',  label: 'Chinese (Mandarin)', flag: '🇨🇳', script: 'Simplified Chinese + Pinyin', easyCount: 20, advancedCount: 97  },
  { code: 'japanese', label: 'Japanese',            flag: '🇯🇵', script: 'Hiragana/Katakana/Kanji',   easyCount: 20, advancedCount: 50  },
  { code: 'russian',  label: 'Russian',             flag: '🇷🇺', script: 'Cyrillic',                 easyCount: 20, advancedCount: 95  },
  { code: 'spanish',  label: 'Spanish',             flag: '🇪🇸', script: 'Latin',                    easyCount: 20, advancedCount: 50  },
  { code: 'thai',     label: 'Thai',                flag: '🇹🇭', script: 'Thai script + Romanized',  easyCount: 20, advancedCount: 87  },
];

export type Difficulty = 'easy' | 'advanced';

// Load cards for a given language + difficulty tier.
// Called server-side (Next.js Server Component or API route).
export function getCards(languageCode: string, difficulty: Difficulty): FlashCard[] {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const data = require(`./cards/${languageCode}.json`);
  return (data[difficulty] as FlashCard[]) ?? [];
}

export function getLanguage(code: string): LanguageMeta | undefined {
  return LANGUAGES.find(l => l.code === code);
}
