import { ComponentFixture, TestBed } from '@angular/core/testing';

import { B1NetzwerkCoursebookComponent } from './b1-netzwerk-coursebook.component';

describe('B1NetzwerkCoursebookComponent', () => {
  let component: B1NetzwerkCoursebookComponent;
  let fixture: ComponentFixture<B1NetzwerkCoursebookComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [B1NetzwerkCoursebookComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(B1NetzwerkCoursebookComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
