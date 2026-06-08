import { ComponentFixture, TestBed } from '@angular/core/testing';

import { A2GrammatikAktivComponent } from './a2-grammatik-aktiv.component';

describe('A2GrammatikAktivComponent', () => {
  let component: A2GrammatikAktivComponent;
  let fixture: ComponentFixture<A2GrammatikAktivComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [A2GrammatikAktivComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(A2GrammatikAktivComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
