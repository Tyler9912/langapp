import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Study — LinguaRep',
  description: 'Practice Chinese, Japanese, Russian, Spanish, and Thai flashcards with spaced repetition. Due cards first, new cards next.',
  openGraph: {
    title: 'Study — LinguaRep',
    description: 'Spaced repetition flashcards for 5 languages.',
    type: 'website',
  },
};

export default function StudyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
