import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { RouterTestingModule } from '@angular/router/testing';

import { LevelB1Component } from './level-b1.component';

describe('LevelB1Component', () => {
  let component: LevelB1Component;
  let fixture: ComponentFixture<LevelB1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, RouterTestingModule],
      declarations: [LevelB1Component],
    }).compileComponents();

    fixture = TestBed.createComponent(LevelB1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('links all four resources to their existing destinations', () => {
    const page: HTMLElement = fixture.nativeElement;
    const cards = Array.from(page.querySelectorAll('.resource-grid a'));
    expect(cards.map((card) => card.querySelector('h3')?.textContent)).toEqual([
      'B1 Flashcards',
      'Coursebook Solve',
      'Exercise Book Solve',
      'Grammar Solve',
    ]);
    expect(cards.map((card) => card.getAttribute('href'))).toEqual([
      '/flashcards',
      '/level/b1/netzwerk-coursebook',
      '/level/b1/netzwerk-exercisebook',
      '/level/b1/grammatik-aktiv',
    ]);
    expect(
      page.querySelector('.flashcards .resource-name')?.textContent,
    ).toContain('TOPIC-BASED VOCABULARY');
  });

  it('links the exam hub and all four skill libraries', () => {
    const page: HTMLElement = fixture.nativeElement;
    expect(page.querySelector('.exam-entry-link')?.getAttribute('href')).toBe(
      '/level/b1/exam-preparation',
    );
    const links = Array.from(page.querySelectorAll('.skill-picker a'));
    expect(
      links.map((link) => link.querySelector('strong')?.textContent),
    ).toEqual(['Lesen', 'Hören', 'Schreiben', 'Sprechen']);
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/level/b1/exam-preparation?skill=lesen',
      '/level/b1/exam-preparation?skill=hoeren',
      '/level/b1/exam-preparation?skill=schreiben',
      '/level/b1/exam-preparation?skill=sprechen',
    ]);
  });
});
