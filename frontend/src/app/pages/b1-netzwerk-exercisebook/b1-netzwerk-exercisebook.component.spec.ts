import { ComponentFixture, TestBed } from '@angular/core/testing';

import { B1NetzwerkExercisebookComponent } from './b1-netzwerk-exercisebook.component';

describe('B1NetzwerkExercisebookComponent', () => {
  let component: B1NetzwerkExercisebookComponent;
  let fixture: ComponentFixture<B1NetzwerkExercisebookComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [B1NetzwerkExercisebookComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(B1NetzwerkExercisebookComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
