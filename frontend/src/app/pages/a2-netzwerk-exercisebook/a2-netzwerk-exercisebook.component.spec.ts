import { ComponentFixture, TestBed } from '@angular/core/testing';

import { A2NetzwerkExercisebookComponent } from './a2-netzwerk-exercisebook.component';

describe('A2NetzwerkExercisebookComponent', () => {
  let component: A2NetzwerkExercisebookComponent;
  let fixture: ComponentFixture<A2NetzwerkExercisebookComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [A2NetzwerkExercisebookComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(A2NetzwerkExercisebookComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
