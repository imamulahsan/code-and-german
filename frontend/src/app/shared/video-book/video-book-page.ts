import { showMobileContent } from '../mobile-navigation';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

export interface BookChapter {
  number: number;
  title: string;
  description: string;
  /** Add the real public YouTube video ID when the lesson is ready. */
  youtubeId: string | null;
}
export interface VideoBookConfig {
  resourceTitle: string;
  resourceSubtitle: string;
  bookTitle: string;
  brand: string;
  route: string;
  unit: 'chapter' | 'lesson';
  units: 'chapters' | 'lessons';
  headline: string;
  highlight: string;
  description: string;
  chapters: readonly BookChapter[];
}

/** Shared page behavior. Progress belongs to each page instance for this visit. */
export abstract class VideoBookPage {
  readonly chapters: readonly BookChapter[];
  selectedChapter: BookChapter;
  videoUrl: SafeResourceUrl | null = null;
  isPlaying = false;
  showStudyTips = false;
  completedChapters = new Set<number>();

  protected constructor(
    private sanitizer: DomSanitizer,
    readonly course: VideoBookConfig,
  ) {
    this.chapters = course.chapters;
    this.selectedChapter = this.chapters[0];
  }
  get selectedIndex(): number {
    return this.chapters.findIndex(
      (chapter) => chapter.number === this.selectedChapter.number,
    );
  }
  get selectedNumber(): string {
    return this.selectedChapter.number.toString().padStart(2, '0');
  }
  get hasVideo(): boolean {
    return (
      !!this.selectedChapter.youtubeId &&
      /^[a-zA-Z0-9_-]{11}$/.test(this.selectedChapter.youtubeId)
    );
  }
  get progress(): number {
    return (this.completedChapters.size / this.chapters.length) * 100;
  }
  selectChapter(chapter: BookChapter, target?: HTMLElement): void {
    this.selectedChapter = chapter;
    this.stopVideo();
    showMobileContent(target);
  }
  playChapter(): void {
    if (!this.hasVideo) return;
    this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube-nocookie.com/embed/${this.selectedChapter.youtubeId}?rel=0`,
    );
    this.isPlaying = true;
  }
  stopVideo(): void {
    this.videoUrl = null;
    this.isPlaying = false;
  }
  previousChapter(): void {
    if (this.selectedIndex > 0)
      this.selectChapter(this.chapters[this.selectedIndex - 1]);
  }
  nextChapter(): void {
    if (this.selectedIndex < this.chapters.length - 1)
      this.selectChapter(this.chapters[this.selectedIndex + 1]);
  }
  toggleStudied(): void {
    const number = this.selectedChapter.number;
    if (this.completedChapters.has(number))
      this.completedChapters.delete(number);
    else this.completedChapters.add(number);
  }
}
