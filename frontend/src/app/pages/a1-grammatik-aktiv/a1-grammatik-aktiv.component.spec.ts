import { ComponentFixture, TestBed } from '@angular/core/testing';

import { A1GrammatikAktivComponent } from './a1-grammatik-aktiv.component';

describe('A1GrammatikAktivComponent', () => {
  let component: A1GrammatikAktivComponent;
  let fixture: ComponentFixture<A1GrammatikAktivComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [A1GrammatikAktivComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(A1GrammatikAktivComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
