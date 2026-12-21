import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { NavbarComponent } from './navbar.component';
@Component({ template: '' })
class NavigationTargetComponent {}

describe('NavbarComponent', () => {
  let component: NavbarComponent;
  let fixture: ComponentFixture<NavbarComponent>;
  let router: Router;
  const paths = [
    '',
    'level/b1',
    'university-study',
    'ausbildung',
    'pathways-germany',
  ];
  const page = (): HTMLElement => fixture.nativeElement;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RouterTestingModule.withRoutes(
          paths.map((path) => ({ path, component: NavigationTargetComponent })),
        ),
      ],
      declarations: [NavbarComponent, NavigationTargetComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(NavbarComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });
  it('provides all five destinations in a labelled navigation region', () => {
    expect(page().querySelector('nav')?.getAttribute('aria-label')).toBe(
      'Main navigation',
    );
    expect(
      Array.from(page().querySelectorAll('.nav-links a')).map((link) =>
        link.getAttribute('href'),
      ),
    ).toEqual(paths.map((path) => '/' + path));
    const toggle = page().querySelector('button')!;
    expect(toggle.getAttribute('aria-controls')).toBe('main-nav-links');
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
  });
  it('opens and closes the mobile links with the toggle', () => {
    const toggle = page().querySelector<HTMLButtonElement>('button')!;
    toggle.click();
    fixture.detectChanges();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(toggle.getAttribute('aria-label')).toBe('Close navigation menu');
    expect(
      page().querySelector('.nav-links')?.classList.contains('open'),
    ).toBeTrue();
    toggle.click();
    fixture.detectChanges();
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(
      page().querySelector('.nav-links')?.classList.contains('open'),
    ).toBeFalse();
  });
  it('closes on Escape and returns focus to the toggle', () => {
    component.toggleMenu();
    fixture.detectChanges();
    const focus = spyOn(
      page().querySelector<HTMLButtonElement>('button')!,
      'focus',
    );
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    expect(component.menuOpen).toBeFalse();
    expect(focus).toHaveBeenCalled();
  });
  it('navigates from each menu link, closes it, and marks the active page', async () => {
    const links = Array.from(
      page().querySelectorAll<HTMLAnchorElement>('.nav-links a'),
    );
    for (let index = 0; index < links.length; index++) {
      component.toggleMenu();
      fixture.detectChanges();
      links[index].click();
      await fixture.whenStable();
      fixture.detectChanges();
      expect(router.url).toBe('/' + paths[index]);
      expect(component.menuOpen).toBeFalse();
      expect(links[index].getAttribute('aria-current')).toBe('page');
    }
  });
  it('closes on external route changes and when returning to desktop width', async () => {
    component.toggleMenu();
    await router.navigateByUrl('/ausbildung');
    expect(component.menuOpen).toBeFalse();
    component.toggleMenu();
    spyOn(window, 'matchMedia').and.returnValue({
      matches: false,
    } as MediaQueryList);
    window.dispatchEvent(new Event('resize'));
    expect(component.menuOpen).toBeFalse();
  });
});
