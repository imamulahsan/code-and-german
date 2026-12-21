import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { RouterTestingModule } from '@angular/router/testing';
import { B1GrammatikAktivComponent } from './b1-grammatik-aktiv.component';

describe('B1GrammatikAktivComponent', () => {
  let component: B1GrammatikAktivComponent;
  let fixture: ComponentFixture<B1GrammatikAktivComponent>;
  const page = (): HTMLElement => fixture.nativeElement;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, RouterTestingModule],
      declarations: [B1GrammatikAktivComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(B1GrammatikAktivComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('renders the correct book and complete library without a signup gate', () => {
    expect(
      page().querySelector('.breadcrumb [aria-current]')?.textContent,
    ).toContain('Grammar Solve');
    expect(component.chapters.length).toBe(25);
    expect(page().querySelectorAll('.chapter-card').length).toBe(25);
    expect(component.chapters.map((item) => item.number)).toEqual(
      Array.from({ length: 25 }, (_, i) => i + 1),
    );
    expect(
      component.chapters.every((item) => item.youtubeId === null),
    ).toBeTrue();
    expect(page().querySelector('#chapters-title')?.textContent).toContain(
      'All lessons',
    );
    expect(page().textContent).toContain('No registration required right now');
    expect(page().querySelector('input[type="email"]')).toBeNull();
    expect(page().querySelector('iframe')).toBeNull();
    expect(page().querySelector('.hero-actions a')?.getAttribute('href')).toBe(
      '/level/b1/grammatik-aktiv#chapter-player',
    );
  });

  it('selects the final unit and bounds the next and previous controls', () => {
    page().querySelectorAll<HTMLButtonElement>('.chapter-card')[25 - 1].click();
    fixture.detectChanges();
    expect(component.selectedChapter.title).toBe('Lesson 25');
    expect(page().querySelector('.chapter-details h3')?.textContent).toContain(
      'Lesson 25',
    );
    expect(
      page().querySelector('.chapter-details .eyebrow')?.textContent,
    ).toContain('/ 25');
    expect(
      page().querySelectorAll('.chapter-card[aria-pressed="true"]').length,
    ).toBe(1);
    expect(
      page().querySelectorAll<HTMLButtonElement>('.chapter-controls button')[1]
        .disabled,
    ).toBeTrue();
    component.nextChapter();
    expect(component.selectedChapter.number).toBe(25);
    page()
      .querySelector<HTMLButtonElement>('.chapter-controls button')!
      .click();
    fixture.detectChanges();
    expect(component.selectedChapter.number).toBe(25 - 1);
  });

  it('uses the correct total for session study progress and supports undo', () => {
    page().querySelector<HTMLButtonElement>('.studied-button')!.click();
    fixture.detectChanges();
    expect(component.completedChapters.size).toBe(1);
    expect(component.progress).toBeCloseTo(100 / 25);
    const progress = page().querySelector('[role="progressbar"]')!;
    expect(progress.getAttribute('aria-valuemax')).toBe('25');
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
