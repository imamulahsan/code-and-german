import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { RouterTestingModule } from '@angular/router/testing';
import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, RouterTestingModule, HomeComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });
  it('introduces B1 and links directly to every B1 resource', () => {
    const page: HTMLElement = fixture.nativeElement;
    expect(page.querySelector('h1')?.textContent).toContain('Start with B1.');
    const links = Array.from(page.querySelectorAll('.resource-panel a')).map(
      (link) => link.getAttribute('href'),
    );
    expect(links).toEqual([
      '/level/b1/netzwerk-coursebook',
      '/level/b1/netzwerk-exercisebook',
      '/level/b1/grammatik-aktiv',
      '/level/b1',
    ]);
    expect(page.querySelectorAll('a[href*="/level/a"]').length).toBe(0);
  });
  it('offers the three Germany pathways', () => {
    const page: HTMLElement = fixture.nativeElement;
    const cards = Array.from(page.querySelectorAll('.pathway-grid a'));
    expect(cards.map((card) => card.querySelector('h3')?.textContent)).toEqual([
      'University',
      'Ausbildung',
      'Other',
    ]);
    expect(cards.map((card) => card.getAttribute('href'))).toEqual([
      '/university-study',
      '/ausbildung',
      '/pathways-germany',
    ]);
  });
  it('toggles phrase translations in both directions', () => {
    const button = fixture.nativeElement.querySelector('.phrase button');
    button.click();
    fixture.detectChanges();
    expect(
      fixture.nativeElement.querySelector('.translation').textContent,
    ).toContain('Is the room still available?');
    expect(button.getAttribute('aria-expanded')).toBe('true');
    button.click();
    fixture.detectChanges();
    expect(component.showTranslation).toBeFalse();
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });
  it('resets the translation when another life topic is selected', () => {
    fixture.nativeElement.querySelector('.phrase button').click();
    fixture.detectChanges();
    fixture.nativeElement.querySelectorAll('.life-tabs button')[1].click();
    fixture.detectChanges();
    expect(component.showTranslation).toBeFalse();
    expect(
      fixture.nativeElement.querySelector('.phrase h4').textContent,
    ).toContain('Welche Unterlagen brauchen Sie?');
    expect(
      fixture.nativeElement
        .querySelectorAll('.life-tabs button')[1]
        .getAttribute('aria-pressed'),
    ).toBe('true');
  });
  it('switches all five student guides, tips, sources, and phrases together', () => {
    const page: HTMLElement = fixture.nativeElement;
    const buttons = Array.from(
      page.querySelectorAll<HTMLButtonElement>('.life-tabs button'),
    );
    expect(buttons.length).toBe(5);
    expect(component.lifeTopics.map((topic) => topic.tab)).toEqual([
      'Housing',
      'Health insurance',
      'Transport',
      'Banking',
      'Everyday life',
    ]);
    buttons.forEach((button, index) => {
      button.click();
      fixture.detectChanges();
      const topic = component.lifeTopics[index];
      expect(page.querySelector('.life-panel h3')?.textContent).toContain(
        topic.title,
      );
      expect(page.querySelectorAll('.life-tips li').length).toBe(3);
      expect(page.querySelector('.life-next')?.textContent).toContain(
        topic.task,
      );
      expect(page.querySelector('.life-source')?.getAttribute('href')).toBe(
        topic.url,
      );
      expect(page.querySelector('.life-source')?.getAttribute('rel')).toContain(
        'noopener',
      );
      expect(
        page.querySelectorAll('.life-tabs [aria-pressed="true"]').length,
      ).toBe(1);
      page.querySelector<HTMLButtonElement>('.phrase button')!.click();
      fixture.detectChanges();
      expect(page.querySelector('.translation')?.textContent).toContain(
        topic.translation,
      );
    });
  });
});
