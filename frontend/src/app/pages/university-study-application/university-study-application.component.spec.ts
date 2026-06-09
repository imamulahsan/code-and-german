import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UniversityStudyApplicationComponent } from './university-study-application.component';

describe('UniversityStudyApplicationComponent', () => {
  let component: UniversityStudyApplicationComponent;
  let fixture: ComponentFixture<UniversityStudyApplicationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UniversityStudyApplicationComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(UniversityStudyApplicationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
