import { Component, SecurityContext } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { DomSanitizer } from '@angular/platform-browser';
import { By } from '@angular/platform-browser';
import { ExamPreparationComponent } from './exam-preparation.component';
import { EXAM_SKILLS } from './exam-preparation.data';

@Component({ template: '<router-outlet></router-outlet>' })
class ExamTestHostComponent {}

describe('ExamPreparationComponent', () => {
  let fixture: ComponentFixture<ExamTestHostComponent>;
  let component: ExamPreparationComponent;
  let router: Router;
  const page = (): HTMLElement => fixture.nativeElement;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        CommonModule,
        RouterTestingModule.withRoutes([
          {
            path: 'level/b1/exam-preparation',
            component: ExamPreparationComponent,
          },
        ]),
      ],
      declarations: [ExamPreparationComponent, ExamTestHostComponent],
    }).compileComponents();
    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(ExamTestHostComponent);
    fixture.detectChanges();
    await router.navigateByUrl('/level/b1/exam-preparation');
    fixture.detectChanges();
    component = fixture.debugElement.query(
      By.directive(ExamPreparationComponent),
    ).componentInstance;
  });

  it('starts with Lesen and a relevant public video without loading an iframe', () => {
    expect(page().querySelectorAll('.skill-card').length).toBe(4);
    expect(component.skill.id).toBe('lesen');
    expect(page().querySelector('#videos-title')?.textContent).toContain(
      'Lesen',
    );
    expect(page().querySelector('.video-details h3')?.textContent).toContain(
      'Lesen B1',
    );
    expect(page().querySelector('iframe')).toBeNull();
    expect(page().querySelector('input[type="email"]')).toBeNull();
  });

  it('renders ten Lesen slots with one available video and nine honest pending slots', () => {
    expect(component.skill.videos.length).toBe(10);
    expect(page().querySelectorAll('.video-card').length).toBe(10);
    expect(component.availableVideoCount).toBe(1);
    expect(page().querySelectorAll('.video-card.pending').length).toBe(9);
    expect(page().querySelectorAll('.video-card.pending a').length).toBe(0);
    expect(
      page().querySelectorAll('.video-card.pending .video-poster:disabled')
        .length,
    ).toBe(9);
    expect(page().querySelectorAll('.video-actions a').length).toBe(1);
    expect(
      page().querySelectorAll('.video-details h3')[9].textContent,
    ).toContain('Lesen Video 10');
    for (const video of component.skill.videos.slice(1)) {
      component.playVideo(video);
      expect(component.videoUrl).toBeNull();
      expect(component.selectedVideo).toBeNull();
    }
  });

  it('switches the URL, video links, and practice activity for every skill', async () => {
    const buttons = Array.from(
      page().querySelectorAll<HTMLButtonElement>('.skill-card'),
    );
    for (let index = 0; index < buttons.length; index++) {
      buttons[index].click();
      await fixture.whenStable();
      fixture.detectChanges();
      const skill = EXAM_SKILLS[index];
      expect(router.url).toBe('/level/b1/exam-preparation?skill=' + skill.id);
      expect(component.skill.id).toBe(skill.id);
      expect(skill.videos.length).toBe(10);
      expect(page().querySelectorAll('.video-card').length).toBe(10);
      expect(page().querySelectorAll('.video-card.pending').length).toBe(9);
      expect(component.availableVideoCount).toBe(1);
      expect(
        page().querySelectorAll('.video-details h3')[9].textContent,
      ).toContain(skill.name + ' Video 10');
      expect(page().querySelectorAll('.video-card.pending a').length).toBe(0);
      expect(buttons[index].getAttribute('aria-pressed')).toBe('true');
      expect(
        page().querySelectorAll('.skill-card[aria-pressed="true"]').length,
      ).toBe(1);
      expect(
        page().querySelector('.video-actions a')?.getAttribute('href'),
      ).toBe(skill.videos[0].sourceUrl);
      expect(page().querySelector('#practice-title')?.textContent).toContain(
        skill.practiceTitle,
      );
      expect(page().querySelectorAll('.practice-section li').length).toBe(3);
    }
  });

  it('supports direct skill links and falls back safely for unknown values', async () => {
    await router.navigateByUrl('/level/b1/exam-preparation?skill=hoeren');
    fixture.detectChanges();
    expect(component.skill.name).toBe('Hören');
    expect(page().querySelector('.video-details h3')?.textContent).toContain(
      'Hören B1',
    );
    await router.navigateByUrl('/level/b1/exam-preparation?skill=unknown');
    fixture.detectChanges();
    expect(component.skill.id).toBe('lesen');
  });

  it('prepares the requested video only after play and clears it when switching skills', async () => {
    const video = component.skill.videos[0];
    component.playVideo(video);
    expect(component.selectedVideo).toBe(video);
    expect(
      TestBed.inject(DomSanitizer).sanitize(
        SecurityContext.RESOURCE_URL,
        component.videoUrl,
      ),
    ).toBe(`https://www.youtube-nocookie.com/embed/${video.youtubeId}?rel=0`);
    component.stopVideo();
    expect(component.videoUrl).toBeNull();
    component.playVideo(video);
    await router.navigateByUrl('/level/b1/exam-preparation?skill=sprechen');
    fixture.detectChanges();
    expect(component.selectedVideo).toBeNull();
    expect(component.videoUrl).toBeNull();
    expect(page().querySelector('iframe')).toBeNull();
    component.playVideo(video);
    expect(component.videoUrl).toBeNull();
  });

  it('provides distinct real source links for every skill and a direct-link fallback', () => {
    const ids = EXAM_SKILLS.flatMap((skill) =>
      skill.videos.map((video) => video.id),
    );
    expect(new Set(ids).size).toBe(ids.length);
    for (const skill of EXAM_SKILLS) {
      expect(skill.videos.length).toBeGreaterThan(0);
      for (const video of skill.videos) {
        if (video.youtubeId) {
          expect(video.youtubeId).toMatch(/^[a-zA-Z0-9_-]{11}$/);
          expect(video.sourceUrl).toBe(
            'https://www.youtube.com/watch?v=' + video.youtubeId,
          );
        } else {
          expect(video.sourceUrl).toBeNull();
        }
      }
    }
    const link = page().querySelector('.video-actions a')!;
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toContain('noopener');
    expect(
      page().querySelector('.official-practice')?.getAttribute('href'),
    ).toBe('https://www.goethe.de/de/m/spr/prf/ueb/pb1.html');
  });
});
