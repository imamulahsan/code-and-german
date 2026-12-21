import { Component } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { VideoBookPage } from '../../shared/video-book/video-book-page';
import { B1_EXERCISEBOOK_CHAPTERS } from './b1-exercisebook.data';

@Component({
  selector: 'app-b1-netzwerk-exercisebook',
  templateUrl: '../../shared/video-book/video-book-page.html',
  styleUrls: ['../../shared/video-book/video-book-page.css'],
})
export class B1NetzwerkExercisebookComponent extends VideoBookPage {
  constructor(sanitizer: DomSanitizer) {
    super(sanitizer, {
      resourceTitle: 'Exercise Book Solve',
      resourceSubtitle: 'Exercise book solutions',
      bookTitle: 'Netzwerk B1 Exercise Book',
      brand: 'Netzwerk',
      route: '/level/b1/netzwerk-exercisebook',
      unit: 'chapter',
      units: 'chapters',
      headline: 'Practice makes progress.',
      highlight: 'Make it your own.',
      description:
        'Turn what you learn into what you can do. Explore Netzwerk B1 exercise book solutions, understand your mistakes, and build confidence one chapter at a time.',
      chapters: B1_EXERCISEBOOK_CHAPTERS,
    });
  }
}
