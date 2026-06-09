import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UniversityStudyComponent } from './university-study.component';

describe('UniversityStudyComponent', () => {
  let component: UniversityStudyComponent;
  let fixture: ComponentFixture<UniversityStudyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UniversityStudyComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(UniversityStudyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
