import { Component } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { VideoBookPage } from '../../shared/video-book/video-book-page';
import { B1_GRAMMAR_LESSONS } from './b1-grammar.data';

@Component({
  selector: 'app-b1-grammatik-aktiv',
  templateUrl: '../../shared/video-book/video-book-page.html',
  styleUrls: ['../../shared/video-book/video-book-page.css'],
})
export class B1GrammatikAktivComponent extends VideoBookPage {
  constructor(sanitizer: DomSanitizer) {
    super(sanitizer, {
      resourceTitle: 'Grammar Solve',
      resourceSubtitle: 'Grammar explanations & solutions',
      bookTitle: 'Grammatik Aktiv B1',
      brand: 'Grammatik Aktiv',
      route: '/level/b1/grammatik-aktiv',
      unit: 'lesson',
      units: 'lessons',
      headline: 'Learn the rules.',
      highlight: 'Find your flow.',
      description:
        'Grammar makes more sense when you put it to work. Explore 25 Grammatik Aktiv B1 lessons with room to pause, practise, and connect the rules with everyday German.',
      chapters: B1_GRAMMAR_LESSONS,
    });
  }
}
