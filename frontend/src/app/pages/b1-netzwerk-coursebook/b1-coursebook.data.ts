import { BookChapter } from '../../shared/video-book/video-book-page';

export type CoursebookChapter = BookChapter;

// The previous IDs were unrelated sample clips, not B1 coursebook lessons.
// Keep chapter slots explicit until the actual lesson links are provided.
export const B1_COURSEBOOK_CHAPTERS: readonly CoursebookChapter[] = Array.from(
  { length: 12 },
  (_, index) => ({
    number: index + 1,
    title: `Chapter ${index + 1}`,
    description: `Work through Chapter ${index + 1} of your Netzwerk B1 coursebook with step-by-step solutions and explanations. Keep your book nearby and pause whenever you want to practise.`,
    youtubeId: null,
  }),
);
