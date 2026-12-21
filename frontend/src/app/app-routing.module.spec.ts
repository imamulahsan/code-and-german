import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { AppRoutingModule } from './app-routing.module';

describe('B1 application routing', () => {
  let router: Router;
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [AppRoutingModule, RouterTestingModule],
    });
    router = TestBed.inject(Router);
  });

  it('keeps B1 resources and removes beginner course routes', () => {
    const paths = router.config.map((route) => route.path);
    expect(paths).toContain('level/b1');
    expect(paths).toContain('level/b1/exam-preparation');
    expect(paths).toContain('level/b1/netzwerk-coursebook');
    expect(paths).toContain('level/b1/netzwerk-exercisebook');
    expect(paths).toContain('level/b1/grammatik-aktiv');
    expect(paths.some((path) => path?.startsWith('level/a'))).toBeFalse();
  });

  it('returns visitors using removed course URLs to the homepage', async () => {
    for (const url of [
      '/level/a1',
      '/level/a2',
      '/level/a1/netzwerk-coursebook',
      '/level/a2/grammatik-aktiv',
    ]) {
      await router.navigateByUrl(url);
      expect(router.url).toBe('/');
    }
  });
});
