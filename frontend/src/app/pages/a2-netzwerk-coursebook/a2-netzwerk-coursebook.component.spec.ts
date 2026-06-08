import { ComponentFixture, TestBed } from '@angular/core/testing';

import { A2NetzwerkCoursebookComponent } from './a2-netzwerk-coursebook.component';

describe('A2NetzwerkCoursebookComponent', () => {
  let component: A2NetzwerkCoursebookComponent;
  let fixture: ComponentFixture<A2NetzwerkCoursebookComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [A2NetzwerkCoursebookComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(A2NetzwerkCoursebookComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
