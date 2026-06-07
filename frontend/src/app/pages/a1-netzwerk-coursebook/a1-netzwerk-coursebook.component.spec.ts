import { ComponentFixture, TestBed } from '@angular/core/testing';

import { A1NetzwerkCoursebookComponent } from './a1-netzwerk-coursebook.component';

describe('A1NetzwerkCoursebookComponent', () => {
  let component: A1NetzwerkCoursebookComponent;
  let fixture: ComponentFixture<A1NetzwerkCoursebookComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [A1NetzwerkCoursebookComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(A1NetzwerkCoursebookComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
