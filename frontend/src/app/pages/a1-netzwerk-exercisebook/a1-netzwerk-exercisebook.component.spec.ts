import { ComponentFixture, TestBed } from '@angular/core/testing';

import { A1NetzwerkExercisebookComponent } from './a1-netzwerk-exercisebook.component';

describe('A1NetzwerkExercisebookComponent', () => {
  let component: A1NetzwerkExercisebookComponent;
  let fixture: ComponentFixture<A1NetzwerkExercisebookComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [A1NetzwerkExercisebookComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(A1NetzwerkExercisebookComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
