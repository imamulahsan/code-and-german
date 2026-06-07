import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface Flashcard {
  german: string;
  english: string;
  example: string;
  category: string;
}

@Component({
  selector: 'app-flashcards',
  templateUrl: './flashcards.component.html',
  styleUrls: ['./flashcards.component.css']
})
export class FlashcardsComponent implements OnInit {
  allCards: Flashcard[] = [];
  filteredCards: Flashcard[] = [];

  selectedLevel = '';
  selectedAlphabet = '';

  levels = ['A1', 'A2', 'B1'];
  alphabets: string[] = [];

  currentIndex = 0;
  showAnswer = false;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {}

  selectLevel(level: string): void {
    this.selectedLevel = level;
    this.selectedAlphabet = '';
    this.filteredCards = [];
    this.currentIndex = 0;
    this.showAnswer = false;

    const fileName = level.toLowerCase();

    this.http.get<Flashcard[]>(`assets/${fileName}.json`).subscribe({
      next: (data) => {
        this.allCards = data;
        this.alphabets = [...new Set(data.map(card => card.category))].sort();
      },
      error: (error) => {
        console.error('Error loading flashcards:', error);
      }
    });
  }

  selectAlphabet(alphabet: string): void {
    this.selectedAlphabet = alphabet;
    this.filteredCards = this.allCards.filter(
      card => card.category === alphabet
    );
    this.currentIndex = 0;
    this.showAnswer = false;
  }

  get currentCard(): Flashcard | null {
    return this.filteredCards.length
      ? this.filteredCards[this.currentIndex]
      : null;
  }

  toggleAnswer(): void {
    this.showAnswer = !this.showAnswer;
  }

  nextCard(): void {
    this.showAnswer = false;
    this.currentIndex =
      (this.currentIndex + 1) % this.filteredCards.length;
  }

  previousCard(): void {
    this.showAnswer = false;
    this.currentIndex =
      (this.currentIndex - 1 + this.filteredCards.length) %
      this.filteredCards.length;
  }

  resetSelection(): void {
    this.selectedLevel = '';
    this.selectedAlphabet = '';
    this.allCards = [];
    this.filteredCards = [];
    this.currentIndex = 0;
    this.showAnswer = false;
  }
}