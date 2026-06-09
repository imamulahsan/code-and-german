import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AusbildungApplicationComponent } from './ausbildung-application.component';

describe('AusbildungApplicationComponent', () => {
  let component: AusbildungApplicationComponent;
  let fixture: ComponentFixture<AusbildungApplicationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AusbildungApplicationComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AusbildungApplicationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
