import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { By } from '@angular/platform-browser';
import { AppRoutingModule } from '../../app-routing.module';
import { PathwaysGermanyComponent } from './pathways-germany.component';

@Component({ template: '<router-outlet></router-outlet>' })
class PathwaysTestHostComponent {}

describe('PathwaysGermanyComponent', () => {
  let component: PathwaysGermanyComponent;
  let fixture: ComponentFixture<PathwaysTestHostComponent>;
  let router: Router;
  const page = (): HTMLElement => fixture.nativeElement;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        PathwaysGermanyComponent,
        AppRoutingModule,
        RouterTestingModule,
      ],
      declarations: [PathwaysTestHostComponent],
    }).compileComponents();
    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(PathwaysTestHostComponent);
    fixture.detectChanges();
    await router.navigateByUrl('/pathways-germany');
    fixture.detectChanges();
    component = fixture.debugElement.query(
      By.directive(PathwaysGermanyComponent),
    ).componentInstance;
  });

  it('loads one self-contained page with twelve distinct routes and related resources', () => {
    expect(component.pathways.length).toBe(12);
    expect(new Set(component.pathways.map((item) => item.id)).size).toBe(12);
    expect(page().querySelectorAll('app-pathways-germany').length).toBe(1);
    expect(page().querySelectorAll('.pathway-card').length).toBe(12);
    expect(page().querySelectorAll('.filters button').length).toBe(5);
    expect(
      router.config.find((route) => route.path === 'pathways-germany')
        ?.loadComponent,
    ).toBeDefined();
    expect(
      Array.from(page().querySelectorAll('.related-grid a')).map((link) =>
        link.getAttribute('href'),
      ),
    ).toEqual(['/university-study', '/ausbildung', '/level/b1']);
    expect(page().querySelector('iframe')).toBeNull();
  });

  it('filters cards by purpose and updates the selected route with the URL', async () => {
    const buttons = Array.from(
      page().querySelectorAll<HTMLButtonElement>('.filters button'),
    );
    const expectedCounts = [12, 5, 2, 4, 1];
    for (let index = 0; index < buttons.length; index++) {
      buttons[index].click();
      await fixture.whenStable();
      fixture.detectChanges();
      const category = component.categories[index];
      expect(component.selectedCategory).toBe(category.id);
      expect(page().querySelectorAll('.pathway-card').length).toBe(
        expectedCounts[index],
      );
      expect(router.parseUrl(router.url).queryParams['category']).toBe(
        category.id,
      );
      expect(
        component.visiblePathways.every(
          (item) => category.id === 'all' || item.category === category.id,
        ),
      ).toBeTrue();
      expect(
        page().querySelectorAll('.filters [aria-pressed="true"]').length,
      ).toBe(1);
      expect(page().querySelector('#detail-title')?.textContent).toContain(
        component.visiblePathways[0].title,
      );
    }
  });

  it('opens the chosen route inline with its own checks and official link', async () => {
    const card = Array.from(
      page().querySelectorAll<HTMLButtonElement>('.pathway-card'),
    ).find((button) => button.textContent?.includes('Opportunity Card'))!;
    card.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(component.selectedPathwayId).toBe('opportunity-card');
    expect(router.parseUrl(router.url).queryParams['pathway']).toBe(
      'opportunity-card',
    );
    expect(page().querySelector('#detail-title')?.textContent).toContain(
      'Opportunity Card',
    );
    expect(page().querySelectorAll('.detail-checks li').length).toBe(2);
    expect(page().querySelector('.source-link')?.getAttribute('href')).toBe(
      'https://www.make-it-in-germany.com/en/visa-recognition/opportunity-card/job-search',
    );
    expect(
      page().querySelectorAll('.pathway-card[aria-pressed="true"]').length,
    ).toBe(1);
  });

  it('supports direct links and keeps invalid route selections within the current filter', async () => {
    await router.navigateByUrl(
      '/pathways-germany?category=experience&pathway=working-holiday',
    );
    fixture.detectChanges();
    expect(component.selectedPathway.id).toBe('working-holiday');
    expect(page().querySelectorAll('.pathway-card').length).toBe(4);
    await router.navigateByUrl(
      '/pathways-germany?category=family&pathway=eu-blue-card',
    );
    fixture.detectChanges();
    expect(component.selectedPathway.id).toBe('family-reunification');
    expect(page().querySelectorAll('.pathway-card').length).toBe(1);
    await router.navigateByUrl(
      '/pathways-germany?category=unknown&pathway=unknown',
    );
    fixture.detectChanges();
    expect(component.selectedCategory).toBe('all');
    expect(component.selectedPathway.id).toBe('qualified-work');
  });

  it('retains a visit shortlist across filters and supports undo', async () => {
    page().querySelector<HTMLButtonElement>('.save-button')!.click();
    fixture.detectChanges();
    await router.navigateByUrl('/pathways-germany?category=family');
    fixture.detectChanges();
    page().querySelector<HTMLButtonElement>('.save-button')!.click();
    fixture.detectChanges();
    expect(component.savedPathways.size).toBe(2);
    expect(
      page()
        .querySelector('[role="progressbar"]')
        ?.getAttribute('aria-valuenow'),
    ).toBe('2');
    expect(
      page()
        .querySelector('[role="progressbar"]')
        ?.getAttribute('aria-valuemax'),
    ).toBe('12');
    await router.navigateByUrl(
      '/pathways-germany?category=work&pathway=qualified-work',
    );
    fixture.detectChanges();
    expect(
      page().querySelector('.save-button')?.getAttribute('aria-pressed'),
    ).toBe('true');
    page().querySelector<HTMLButtonElement>('.save-button')!.click();
    fixture.detectChanges();
    expect(component.savedPathways.size).toBe(1);
    expect(page().textContent).toContain('For this visit');
  });

  it('distinguishes temporary routes and provides official sources without an eligibility form', () => {
    expect(
      component.pathways.find((item) => item.id === 'au-pair')?.tag,
    ).toContain('TEMPORARY');
    expect(
      component.pathways.find((item) => item.id === 'working-holiday')
        ?.description,
    ).toContain('temporary stay');
    expect(
      component.pathways.find((item) => item.id === 'language-course')?.tag,
    ).toContain('TEMPORARY');
    expect(page().querySelector('.planning-note')?.textContent).toContain(
      'Some routes are temporary',
    );
    expect(page().querySelector('form')).toBeNull();
    for (const pathway of component.pathways) {
      const url = new URL(pathway.sourceUrl);
      expect(url.protocol).toBe('https:');
      expect([
        'www.make-it-in-germany.com',
        'www.arbeitsagentur.de',
        'www.bundesfreiwilligendienst.de',
        'www.auswaertiges-amt.de',
      ]).toContain(url.hostname);
      expect(pathway.checks.length).toBe(2);
    }
    expect(page().querySelector('.source-link')?.getAttribute('rel')).toContain(
      'noopener',
    );
  });
});
