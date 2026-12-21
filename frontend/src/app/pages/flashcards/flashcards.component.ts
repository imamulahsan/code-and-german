import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { HttpClient } from '@angular/common/http';

type WordType =
  | 'noun'
  | 'verb'
  | 'adjective'
  | 'adverb'
  | 'phrase'
  | 'conjunction'
  | 'construction';
export interface VocabularyEntry {
  type: WordType;
  name: string;
  meaning_en: string;
  sentence_de: string;
  translation_en: string;
}
type VocabularyData = Record<string, VocabularyEntry[]>;
interface Flashcard extends VocabularyEntry {
  topic: string;
}

@Component({
  selector: 'app-flashcards',
  templateUrl: './flashcards.component.html',
  styleUrls: ['./flashcards.component.css'],
})
export class FlashcardsComponent implements OnInit {
  allCards: Flashcard[] = [];
  filteredCards: Flashcard[] = [];
  topics: string[] = [];
  selectedTopic = '';
  selectedType = '';
  search = '';
  currentIndex = 0;
  showAnswer = false;
  filtersExpanded = false;
  @ViewChild('studyCard') studyCard?: ElementRef<HTMLElement>;
  loading = false;
  loadError = '';
  readonly wordTypes: WordType[] = [
    'noun',
    'verb',
    'adjective',
    'adverb',
    'phrase',
    'conjunction',
    'construction',
  ];

  constructor(private http: HttpClient) {}
  ngOnInit(): void {
    this.loadCards();
  }

  loadCards(): void {
    this.loading = true;
    this.loadError = '';
    this.http.get<VocabularyData>('assets/b1.json').subscribe({
      next: (data) => {
        this.topics = Object.keys(data);
        this.allCards = Object.entries(data).flatMap(([topic, entries]) =>
          entries.map((entry) => ({ ...entry, topic })),
        );
        this.loading = false;
        this.applyFilters();
      },
      error: () => {
        this.loading = false;
        this.loadError = 'We could not load your vocabulary. Please try again.';
      },
    });
  }

  applyFilters(): void {
    const query = this.search.trim().toLocaleLowerCase('de');
    this.filteredCards = this.allCards.filter(
      (card) =>
        (!this.selectedTopic || card.topic === this.selectedTopic) &&
        (!this.selectedType || card.type === this.selectedType) &&
        (!query ||
          [
            card.name,
            card.meaning_en,
            card.sentence_de,
            card.translation_en,
            card.topic,
          ].some((value) => value.toLocaleLowerCase('de').includes(query))),
    );
    this.currentIndex = 0;
    this.showAnswer = false;
  }

  selectTopic(topic: string): void {
    this.selectedTopic = topic;
    this.applyFilters();
  }
  selectType(type: string): void {
    this.selectedType = type;
    this.applyFilters();
  }
  setSearch(query: string): void {
    this.search = query;
    this.applyFilters();
  }
  resetFilters(): void {
    this.selectedTopic = '';
    this.selectedType = '';
    this.search = '';
    this.applyFilters();
  }
  get currentCard(): Flashcard | null {
    return this.filteredCards[this.currentIndex] ?? null;
  }
  get progress(): number {
    return this.filteredCards.length
      ? ((this.currentIndex + 1) / this.filteredCards.length) * 100
      : 0;
  }
  get filtersActive(): boolean {
    return !!(this.selectedTopic || this.selectedType || this.search);
  }
  toggleAnswer(): void {
    this.showAnswer = !this.showAnswer;
  }
  nextCard(): void {
    this.moveCard(1);
  }
  previousCard(): void {
    this.moveCard(-1);
  }
  private moveCard(direction: number): void {
    if (!this.filteredCards.length) return;
    this.currentIndex =
      (this.currentIndex + direction + this.filteredCards.length) %
      this.filteredCards.length;
    this.showAnswer = false;
    if (window.matchMedia('(max-width: 700px)').matches) {
      this.studyCard?.nativeElement.scrollIntoView({
        block: 'start',
        behavior: 'auto',
      });
    }
  }
  shuffleCards(): void {
    for (let index = this.filteredCards.length - 1; index > 0; index--) {
      const target = Math.floor(Math.random() * (index + 1));
      [this.filteredCards[index], this.filteredCards[target]] = [
        this.filteredCards[target],
        this.filteredCards[index],
      ];
    }
    this.currentIndex = 0;
    this.showAnswer = false;
  }
}
