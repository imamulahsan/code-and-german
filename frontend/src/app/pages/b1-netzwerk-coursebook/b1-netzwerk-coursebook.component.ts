import { Component } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { VideoBookPage } from '../../shared/video-book/video-book-page';
import { B1_COURSEBOOK_CHAPTERS } from './b1-coursebook.data';

@Component({
  selector: 'app-b1-netzwerk-coursebook',
  templateUrl: '../../shared/video-book/video-book-page.html',
  styleUrls: ['../../shared/video-book/video-book-page.css'],
})
export class B1NetzwerkCoursebookComponent extends VideoBookPage {
  constructor(sanitizer: DomSanitizer) {
    super(sanitizer, {
      resourceTitle: 'Coursebook Solve',
      resourceSubtitle: 'Coursebook solutions',
      bookTitle: 'Netzwerk B1 Coursebook',
      brand: 'Netzwerk',
      route: '/level/b1/netzwerk-coursebook',
      unit: 'chapter',
      units: 'chapters',
      headline: 'Your next chapter.',
      highlight: 'In German.',
      description:
        'Netzwerk B1, one chapter at a time. A space for video explanations, coursebook solutions, and the confidence to keep going.',
      chapters: B1_COURSEBOOK_CHAPTERS,
    });
  }
}
