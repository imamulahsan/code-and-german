import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { By } from '@angular/platform-browser';
import { AppRoutingModule } from '../../app-routing.module';
import { UniversityStudyComponent } from './university-study.component';

@Component({ template: '<router-outlet></router-outlet>' })
class UniversityTestHostComponent {}

describe('UniversityStudyComponent', () => {
  let component: UniversityStudyComponent;
  let fixture: ComponentFixture<UniversityTestHostComponent>;
  let router: Router;
  const page = (): HTMLElement => fixture.nativeElement;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, AppRoutingModule, RouterTestingModule],
      declarations: [UniversityStudyComponent, UniversityTestHostComponent],
    }).compileComponents();
    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(UniversityTestHostComponent);
    fixture.detectChanges();
    await router.navigateByUrl('/university-study');
    fixture.detectChanges();
    component = fixture.debugElement.query(
      By.directive(UniversityStudyComponent),
    ).componentInstance;
  });

  it('keeps all eighteen topics in one component with three inline sections', () => {
    expect(component.topics.length).toBe(18);
    expect(new Set(component.topics.map((topic) => topic.id)).size).toBe(18);
    expect(page().querySelectorAll('.section-card').length).toBe(3);
    expect(page().querySelectorAll('.topic-card').length).toBe(6);
    expect(page().querySelectorAll('app-university-study').length).toBe(1);
    expect(
      page().querySelector('a[href="/university-study/basics"]'),
    ).toBeNull();
    expect(page().querySelector('iframe')).toBeNull();
  });

  it('switches sections inline and shows only their own guides', async () => {
    const buttons = Array.from(
      page().querySelectorAll<HTMLButtonElement>('.section-card'),
    );
    for (let index = 0; index < buttons.length; index++) {
      buttons[index].click();
      await fixture.whenStable();
      fixture.detectChanges();
      const section = component.sections[index];
      expect(router.url).toBe('/university-study?section=' + section.id);
      expect(component.selectedSection).toBe(section.id);
      expect(
        component.visibleTopics.every((topic) => topic.section === section.id),
      ).toBeTrue();
      expect(page().querySelectorAll('.topic-card').length).toBe(6);
      expect(
        page().querySelectorAll('.section-card[aria-pressed="true"]').length,
      ).toBe(1);
      expect(page().querySelector('#detail-title')?.textContent).toContain(
        component.visibleTopics[0].title,
      );
    }
  });

  it('opens the selected guide in the same page with its source and next steps', () => {
    page().querySelectorAll<HTMLButtonElement>('.topic-card')[1].click();
    fixture.detectChanges();
    expect(component.selectedTopic.id).toBe('university-types');
    expect(page().querySelector('#detail-title')?.textContent).toContain(
      'Types of Universities',
    );
    expect(page().querySelectorAll('.detail-steps li').length).toBe(2);
    expect(
      page().querySelectorAll('.topic-card[aria-pressed="true"]').length,
    ).toBe(1);
    expect(page().querySelector('.source-link')?.getAttribute('href')).toBe(
      component.selectedTopic.sourceUrl,
    );
    expect(page().querySelector('.source-link')?.getAttribute('rel')).toContain(
      'noopener',
    );
    expect(router.url).toBe('/university-study');
  });

  it('keeps visit progress across sections and allows undoing exploration', async () => {
    component.toggleExplored();
    component.selectTopic(component.visibleTopics[1]);
    component.toggleExplored();
    await router.navigateByUrl('/university-study?section=requirements');
    fixture.detectChanges();
    component.toggleExplored();
    fixture.detectChanges();
    expect(component.exploredTopics.size).toBe(3);
    expect(
      page()
        .querySelector('[role="progressbar"]')
        ?.getAttribute('aria-valuenow'),
    ).toBe('3');
    expect(
      page()
        .querySelector('[role="progressbar"]')
        ?.getAttribute('aria-valuemax'),
    ).toBe('18');
    await router.navigateByUrl('/university-study?section=basics');
    fixture.detectChanges();
    expect(component.exploredTopics.has(component.selectedTopicId)).toBeTrue();
    page().querySelector<HTMLButtonElement>('.explored-button')!.click();
    fixture.detectChanges();
    expect(component.exploredTopics.size).toBe(2);
    expect(page().textContent).toContain('For this visit');
  });

  it('redirects every former subpage to its matching unified section', async () => {
    for (const section of ['basics', 'requirements', 'application']) {
      await router.navigateByUrl('/university-study/' + section);
      fixture.detectChanges();
      expect(router.url).toBe('/university-study?section=' + section);
      expect(component.selectedSection).toBe(section);
      expect(page().querySelectorAll('app-university-study').length).toBe(1);
    }
  });

  it('handles unknown sections and supplies official guidance without implying B1 guarantees admission', async () => {
    await router.navigateByUrl('/university-study?section=unknown');
    fixture.detectChanges();
    expect(component.selectedSection).toBe('basics');
    expect(page().querySelectorAll('.source-grid a').length).toBe(3);
    await router.navigateByUrl('/university-study?section=requirements');
    fixture.detectChanges();
    component.selectTopic(
      component.visibleTopics.find((topic) => topic.id === 'language')!,
    );
    fixture.detectChanges();
    expect(page().querySelector('.detail')?.textContent).toContain(
      'not a universal university entry requirement',
    );
  });
});
