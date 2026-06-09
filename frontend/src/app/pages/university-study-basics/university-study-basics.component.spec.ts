import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UniversityStudyBasicsComponent } from './university-study-basics.component';

describe('UniversityStudyBasicsComponent', () => {
  let component: UniversityStudyBasicsComponent;
  let fixture: ComponentFixture<UniversityStudyBasicsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UniversityStudyBasicsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(UniversityStudyBasicsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
