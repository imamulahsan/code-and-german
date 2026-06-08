import { ComponentFixture, TestBed } from '@angular/core/testing';

import { B1GrammatikAktivComponent } from './b1-grammatik-aktiv.component';

describe('B1GrammatikAktivComponent', () => {
  let component: B1GrammatikAktivComponent;
  let fixture: ComponentFixture<B1GrammatikAktivComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [B1GrammatikAktivComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(B1GrammatikAktivComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
