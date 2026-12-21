import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { RouterTestingModule } from '@angular/router/testing';
import { DomSanitizer } from '@angular/platform-browser';
import { SecurityContext } from '@angular/core';
import { B1NetzwerkCoursebookComponent } from './b1-netzwerk-coursebook.component';

describe('B1NetzwerkCoursebookComponent', () => {
  let component: B1NetzwerkCoursebookComponent;
  let fixture: ComponentFixture<B1NetzwerkCoursebookComponent>;
  const page = (): HTMLElement => fixture.nativeElement;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, RouterTestingModule],
      declarations: [B1NetzwerkCoursebookComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(B1NetzwerkCoursebookComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('shows all twelve chapters without a signup gate or sample videos', () => {
    expect(component.chapters.map((chapter) => chapter.number)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12,
    ]);
    expect(page().querySelectorAll('.chapter-card').length).toBe(12);
    expect(page().textContent).toContain('No registration required right now');
    expect(page().querySelector('input[type="email"]')).toBeNull();
    expect(page().querySelector('iframe')).toBeNull();
    expect(
      component.chapters.every((chapter) => chapter.youtubeId === null),
    ).toBeTrue();
    expect(
      page().querySelector<HTMLButtonElement>('.detail-actions .primary')
        ?.disabled,
    ).toBeTrue();
  });

  it('selects chapters and exposes only one selected card', () => {
    page().querySelectorAll<HTMLButtonElement>('.chapter-card')[5].click();
    fixture.detectChanges();
    expect(component.selectedChapter.number).toBe(6);
    expect(page().querySelector('.chapter-details h3')?.textContent).toContain(
      'Chapter 6',
    );
    expect(
      page().querySelectorAll('.chapter-card[aria-pressed="true"]').length,
    ).toBe(1);
    expect(page().querySelector('.poster-number')?.textContent?.trim()).toBe(
      '06',
    );
  });

  it('keeps previous and next navigation within the chapter bounds', () => {
    component.previousChapter();
    expect(component.selectedChapter.number).toBe(1);
    expect(
      page().querySelector<HTMLButtonElement>('.chapter-controls button')
        ?.disabled,
    ).toBeTrue();
    component.nextChapter();
    expect(component.selectedChapter.number).toBe(2);
    component.selectChapter(component.chapters[11]);
    component.nextChapter();
    fixture.detectChanges();
    expect(component.selectedChapter.number).toBe(12);
    expect(
      page().querySelectorAll<HTMLButtonElement>('.chapter-controls button')[1]
        .disabled,
    ).toBeTrue();
    component.previousChapter();
    expect(component.selectedChapter.number).toBe(11);
  });

  it('supports public video IDs without loading a video before play is requested', () => {
    component.selectChapter({
      ...component.chapters[0],
      youtubeId: 'abcdefghijk',
    });
    expect(component.hasVideo).toBeTrue();
    expect(component.videoUrl).toBeNull();
    component.playChapter();
    const sanitizer = TestBed.inject(DomSanitizer);
    expect(
      sanitizer.sanitize(SecurityContext.RESOURCE_URL, component.videoUrl),
    ).toBe('https://www.youtube-nocookie.com/embed/abcdefghijk?rel=0');
    expect(component.isPlaying).toBeTrue();
    component.selectChapter(component.chapters[1]);
    expect(component.videoUrl).toBeNull();
    expect(component.isPlaying).toBeFalse();
  });

  it('rejects missing and malformed video IDs', () => {
    component.playChapter();
    expect(component.videoUrl).toBeNull();
    component.selectChapter({
      ...component.chapters[0],
      youtubeId: 'https://example.com/not-a-video',
    });
    component.playChapter();
    expect(component.videoUrl).toBeNull();
    expect(component.isPlaying).toBeFalse();
  });

  it('toggles studied chapters and updates progress without counting duplicates', () => {
    const studied = page().querySelector<HTMLButtonElement>('.studied-button')!;
    studied.click();
    fixture.detectChanges();
    expect(component.completedChapters.size).toBe(1);
    expect(studied.getAttribute('aria-pressed')).toBe('true');
    component.nextChapter();
    component.toggleStudied();
    fixture.detectChanges();
    expect(component.completedChapters.size).toBe(2);
    expect(
      page()
        .querySelector('[role="progressbar"]')
        ?.getAttribute('aria-valuenow'),
    ).toBe('2');
    component.toggleStudied();
    fixture.detectChanges();
    expect(component.completedChapters.size).toBe(1);
    expect(page().textContent).toContain('For this visit');
  });

  it('shows and hides the study tips', () => {
    const button = page().querySelector<HTMLButtonElement>(
      '.hero-actions button',
    )!;
    expect(page().querySelector('.study-tips')).toBeNull();
    button.click();
    fixture.detectChanges();
    expect(page().querySelectorAll('.study-tips>div').length).toBe(3);
    expect(button.getAttribute('aria-expanded')).toBe('true');
    button.click();
    fixture.detectChanges();
    expect(page().querySelector('.study-tips')).toBeNull();
  });
});
