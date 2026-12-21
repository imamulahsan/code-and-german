import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { FlashcardsComponent, VocabularyEntry } from './flashcards.component';

const vocabulary: Record<string, VocabularyEntry[]> = {
  'Everyday life and routines': [
    {
      type: 'noun',
      name: 'der Alltag',
      meaning_en: 'everyday life',
      sentence_de: 'Im Alltag fahre ich mit dem Bus.',
      translation_en: 'In everyday life, I travel by bus.',
    },
    {
      type: 'verb',
      name: 'erledigen',
      meaning_en: 'to get something done',
      sentence_de: 'Ich erledige meine Aufgaben.',
      translation_en: 'I get my tasks done.',
    },
  ],
  'University and student life': [
    {
      type: 'noun',
      name: 'die Vorlesung',
      meaning_en: 'lecture',
      sentence_de: 'Die Vorlesung beginnt um neun.',
      translation_en: 'The lecture starts at nine.',
    },
  ],
};

describe('FlashcardsComponent', () => {
  let component: FlashcardsComponent;
  let fixture: ComponentFixture<FlashcardsComponent>;
  let http: HttpTestingController;
  const load = () => {
    http.expectOne('assets/b1.json').flush(vocabulary);
    fixture.detectChanges();
  };
  const page = (): HTMLElement => fixture.nativeElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, RouterTestingModule, HttpClientTestingModule],
      declarations: [FlashcardsComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(FlashcardsComponent);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });
  afterEach(() => http.verify());

  it('automatically loads the grouped deck and displays its topics and count', () => {
    expect(page().textContent).toContain('Loading your B1 vocabulary');
    load();
    expect(component.allCards.length).toBe(3);
    expect(component.topics).toEqual(Object.keys(vocabulary));
    expect(page().querySelector('.collection-count strong')?.textContent).toBe(
      '3',
    );
    expect(page().querySelector('h2')?.textContent).toContain('der Alltag');
    expect(page().querySelector('.answer')).toBeNull();
  });

  it('reveals all bilingual fields and hides the answer when navigating', () => {
    load();
    page().querySelector<HTMLButtonElement>('.reveal')!.click();
    fixture.detectChanges();
    expect(page().querySelector('.meaning')?.textContent).toContain(
      'everyday life',
    );
    expect(page().querySelector('.example [lang="de"]')?.textContent).toContain(
      'Im Alltag fahre ich mit dem Bus.',
    );
    expect(page().querySelector('.translation')?.textContent).toContain(
      'In everyday life, I travel by bus.',
    );
    page()
      .querySelectorAll<HTMLButtonElement>('.card-navigation button')[1]
      .click();
    fixture.detectChanges();
    expect(page().querySelector('h2')?.textContent).toContain('erledigen');
    expect(page().querySelector('.answer')).toBeNull();
    expect(component.currentIndex).toBe(1);
  });

  it('combines topic, type, and search filters through the controls', () => {
    load();
    const selects = page().querySelectorAll('select');
    selects[0].value = 'Everyday life and routines';
    selects[0].dispatchEvent(new Event('change'));
    selects[1].value = 'verb';
    selects[1].dispatchEvent(new Event('change'));
    const search = page().querySelector('input')!;
    search.value = 'TASKS';
    search.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(component.filteredCards.map((card) => card.name)).toEqual([
      'erledigen',
    ]);
    expect(page().querySelector('h2')?.textContent).toContain('erledigen');
    expect(
      page().querySelector<HTMLButtonElement>('.card-navigation button')
        ?.disabled,
    ).toBeTrue();
    page().querySelector<HTMLButtonElement>('.session-bar button')!.click();
    fixture.detectChanges();
    expect(component.filteredCards.length).toBe(3);
    expect(search.value).toBe('');
  });

  it('handles no matches and restores the full deck', () => {
    load();
    component.setSearch('nonexistentword');
    fixture.detectChanges();
    expect(page().textContent).toContain('No matching cards.');
    component.nextCard();
    component.previousCard();
    expect(component.currentIndex).toBe(0);
    page().querySelector<HTMLButtonElement>('.empty button')!.click();
    fixture.detectChanges();
    expect(component.filteredCards.length).toBe(3);
    expect(component.showAnswer).toBeFalse();
  });

  it('wraps in both directions and keeps every card when shuffling', () => {
    load();
    component.previousCard();
    expect(component.currentCard?.name).toBe('die Vorlesung');
    component.nextCard();
    expect(component.currentCard?.name).toBe('der Alltag');
    component.toggleAnswer();
    spyOn(Math, 'random').and.returnValue(0);
    const names = component.filteredCards.map((card) => card.name).sort();
    component.shuffleCards();
    expect(component.filteredCards.map((card) => card.name).sort()).toEqual(
      names,
    );
    expect(component.currentIndex).toBe(0);
    expect(component.showAnswer).toBeFalse();
    expect(component.allCards[0].name).toBe('der Alltag');
  });

  it('shows a recoverable load error and supports retrying', () => {
    http
      .expectOne('assets/b1.json')
      .flush('Unavailable', { status: 503, statusText: 'Unavailable' });
    fixture.detectChanges();
    expect(page().querySelector('[role="alert"]')?.textContent).toContain(
      'could not load',
    );
    page().querySelector<HTMLButtonElement>('[role="alert"] button')!.click();
    fixture.detectChanges();
    load();
    expect(component.filteredCards.length).toBe(3);
    expect(page().querySelector('[role="alert"]')).toBeNull();
  });

  it('handles an empty collection without invalid navigation or progress', () => {
    http.expectOne('assets/b1.json').flush({});
    fixture.detectChanges();
    expect(component.currentCard).toBeNull();
    expect(component.progress).toBe(0);
    expect(page().querySelector('.card-navigation')).toBeNull();
    expect(page().textContent).toContain('No matching cards.');
  });
  it('lets phone users expand and close the filters without losing their search', () => {
    load();
    const toggle = page().querySelector<HTMLButtonElement>('.filter-toggle')!;
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    toggle.click();
    fixture.detectChanges();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(
      page().querySelector('.filters')?.classList.contains('mobile-open'),
    ).toBeTrue();
    const input = page().querySelector('input')!;
    input.value = 'lecture';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    toggle.click();
    fixture.detectChanges();
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(component.currentCard?.name).toBe('die Vorlesung');
    expect(component.search).toBe('lecture');
  });

  it('brings a new card back into view on a phone after reading a long answer', () => {
    load();
    spyOn(window, 'matchMedia').and.returnValue({
      matches: true,
    } as MediaQueryList);
    const scroll = spyOn(
      page().querySelector('.study-card')!,
      'scrollIntoView',
    );
    component.toggleAnswer();
    component.nextCard();
    fixture.detectChanges();
    expect(scroll).toHaveBeenCalledWith({ block: 'start', behavior: 'auto' });
    expect(component.showAnswer).toBeFalse();
    expect(page().querySelector('h2')?.textContent).toContain('erledigen');
  });
});
