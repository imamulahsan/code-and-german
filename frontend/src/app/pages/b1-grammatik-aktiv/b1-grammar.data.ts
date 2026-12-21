import { BookChapter } from '../../shared/video-book/video-book-page';

// Add real grammar lesson video IDs here when they are ready.
export const B1_GRAMMAR_LESSONS: readonly BookChapter[] = Array.from(
  { length: 25 },
  (_, index) => ({
    number: index + 1,
    title: `Lesson ${index + 1}`,
    description: `Work through Lesson ${index + 1} of Grammatik Aktiv B1 with explanations and guided solutions. Follow the examples, practise the rule, and write a sentence of your own.`,
    youtubeId: null,
  }),
);
