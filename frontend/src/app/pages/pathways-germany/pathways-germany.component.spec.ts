import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PathwaysGermanyComponent } from './pathways-germany.component';

describe('PathwaysGermanyComponent', () => {
  let component: PathwaysGermanyComponent;
  let fixture: ComponentFixture<PathwaysGermanyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PathwaysGermanyComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PathwaysGermanyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
