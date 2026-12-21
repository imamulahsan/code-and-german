import { Component } from '@angular/core';
import { EXAM_SKILLS } from '../exam-preparation/exam-preparation.data';

@Component({
  selector: 'app-level-b1',
  templateUrl: './level-b1.component.html',
  styleUrl: './level-b1.component.css',
})
export class LevelB1Component {
  readonly examSkills = EXAM_SKILLS;
}
