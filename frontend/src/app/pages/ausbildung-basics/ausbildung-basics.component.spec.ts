import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AusbildungBasicsComponent } from './ausbildung-basics.component';

describe('AusbildungBasicsComponent', () => {
  let component: AusbildungBasicsComponent;
  let fixture: ComponentFixture<AusbildungBasicsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AusbildungBasicsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AusbildungBasicsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
