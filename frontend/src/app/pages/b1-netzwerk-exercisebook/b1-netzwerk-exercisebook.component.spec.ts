import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { RouterTestingModule } from '@angular/router/testing';
import { B1NetzwerkExercisebookComponent } from './b1-netzwerk-exercisebook.component';

describe('B1NetzwerkExercisebookComponent', () => {
  let component: B1NetzwerkExercisebookComponent;
  let fixture: ComponentFixture<B1NetzwerkExercisebookComponent>;
  const page = (): HTMLElement => fixture.nativeElement;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, RouterTestingModule],
      declarations: [B1NetzwerkExercisebookComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(B1NetzwerkExercisebookComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('renders the correct book and complete library without a signup gate', () => {
    expect(
      page().querySelector('.breadcrumb [aria-current]')?.textContent,
    ).toContain('Exercise Book Solve');
    expect(component.chapters.length).toBe(12);
    expect(page().querySelectorAll('.chapter-card').length).toBe(12);
    expect(component.chapters.map((item) => item.number)).toEqual(
      Array.from({ length: 12 }, (_, i) => i + 1),
    );
    expect(
      component.chapters.every((item) => item.youtubeId === null),
    ).toBeTrue();
    expect(page().querySelector('#chapters-title')?.textContent).toContain(
      'All chapters',
    );
    expect(page().textContent).toContain('No registration required right now');
    expect(page().querySelector('input[type="email"]')).toBeNull();
    expect(page().querySelector('iframe')).toBeNull();
    expect(page().querySelector('.hero-actions a')?.getAttribute('href')).toBe(
      '/level/b1/netzwerk-exercisebook#chapter-player',
    );
  });

  it('selects the final unit and bounds the next and previous controls', () => {
    page().querySelectorAll<HTMLButtonElement>('.chapter-card')[12 - 1].click();
    fixture.detectChanges();
    expect(component.selectedChapter.title).toBe('Chapter 12');
    expect(page().querySelector('.chapter-details h3')?.textContent).toContain(
      'Chapter 12',
    );
    expect(
      page().querySelector('.chapter-details .eyebrow')?.textContent,
    ).toContain('/ 12');
    expect(
      page().querySelectorAll('.chapter-card[aria-pressed="true"]').length,
    ).toBe(1);
    expect(
      page().querySelectorAll<HTMLButtonElement>('.chapter-controls button')[1]
        .disabled,
    ).toBeTrue();
    component.nextChapter();
    expect(component.selectedChapter.number).toBe(12);
    page()
      .querySelector<HTMLButtonElement>('.chapter-controls button')!
      .click();
    fixture.detectChanges();
    expect(component.selectedChapter.number).toBe(12 - 1);
  });

  it('uses the correct total for session study progress and supports undo', () => {
    page().querySelector<HTMLButtonElement>('.studied-button')!.click();
    fixture.detectChanges();
    expect(component.completedChapters.size).toBe(1);
    expect(component.progress).toBeCloseTo(100 / 12);
    const progress = page().querySelector('[role="progressbar"]')!;
    expect(progress.getAttribute('aria-valuemax')).toBe('12');
    expect(progress.getAttribute('aria-valuenow')).toBe('1');
    expect(page().textContent).toContain('For this visit');
    page().querySelector<HTMLButtonElement>('.studied-button')!.click();
    fixture.detectChanges();
    expect(component.completedChapters.size).toBe(0);
  });

  it('provides study tips and a future-access notice without loading a sample clip', () => {
    page().querySelector<HTMLButtonElement>('.hero-actions button')!.click();
    fixture.detectChanges();
    expect(page().querySelectorAll('.study-tips>div').length).toBe(3);
    expect(page().querySelector('.access-note')?.textContent).toContain(
      'verified email',
    );
    component.playChapter();
    expect(component.isPlaying).toBeFalse();
    expect(page().querySelector('.pending-badge')?.textContent).toContain(
      'VIDEO LINK PENDING',
    );
  });
});
