import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UniversityStudyRequirementsComponent } from './university-study-requirements.component';

describe('UniversityStudyRequirementsComponent', () => {
  let component: UniversityStudyRequirementsComponent;
  let fixture: ComponentFixture<UniversityStudyRequirementsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UniversityStudyRequirementsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(UniversityStudyRequirementsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
