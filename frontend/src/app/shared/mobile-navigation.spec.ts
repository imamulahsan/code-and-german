import { showMobileContent } from './mobile-navigation';

describe('mobile content navigation', () => {
  it('scrolls selected content into view on phones', () => {
    spyOn(window, 'matchMedia').and.callFake(
      (query) => ({ matches: query.includes('max-width') }) as MediaQueryList,
    );
    const target = document.createElement('section');
    const scroll = spyOn(target, 'scrollIntoView');
    showMobileContent(target);
    expect(scroll).toHaveBeenCalledWith({ block: 'start', behavior: 'smooth' });
  });
  it('respects reduced motion', () => {
    spyOn(window, 'matchMedia').and.returnValue({
      matches: true,
    } as MediaQueryList);
    const target = document.createElement('section');
    const scroll = spyOn(target, 'scrollIntoView');
    showMobileContent(target);
    expect(scroll).toHaveBeenCalledWith({ block: 'start', behavior: 'auto' });
  });
  it('keeps desktop scroll positions and tolerates missing targets', () => {
    spyOn(window, 'matchMedia').and.returnValue({
      matches: false,
    } as MediaQueryList);
    const target = document.createElement('section');
    const scroll = spyOn(target, 'scrollIntoView');
    showMobileContent(target);
    showMobileContent();
    expect(scroll).not.toHaveBeenCalled();
  });
});
