import { BookChapter } from '../../shared/video-book/video-book-page';

// Add real lesson video IDs here; the previous IDs were unrelated demo clips.
export const B1_EXERCISEBOOK_CHAPTERS: readonly BookChapter[] = Array.from(
  { length: 12 },
  (_, index) => ({
    number: index + 1,
    title: `Chapter ${index + 1}`,
    description: `Practise Chapter ${index + 1} of your Netzwerk B1 exercise book with guided solutions and explanations. Try each exercise first, then compare your answers and review the reasoning.`,
    youtubeId: null,
  }),
);
