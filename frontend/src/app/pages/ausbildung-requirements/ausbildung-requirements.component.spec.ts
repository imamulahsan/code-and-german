import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AusbildungRequirementsComponent } from './ausbildung-requirements.component';

describe('AusbildungRequirementsComponent', () => {
  let component: AusbildungRequirementsComponent;
  let fixture: ComponentFixture<AusbildungRequirementsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AusbildungRequirementsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AusbildungRequirementsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
