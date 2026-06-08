import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-a2-grammatik-aktiv',
  templateUrl: './a2-grammatik-aktiv.component.html',
  styleUrls: ['./a2-grammatik-aktiv.component.css']
})
export class A2GrammatikAktivComponent {
  lessons = [
    { title: 'Lesson 1', youtubeId: 'dQw4w9WgXcQ' },
    { title: 'Lesson 2', youtubeId: 'jNQXAC9IVRw' },
    { title: 'Lesson 3', youtubeId: 'dQw4w9WgXcQ' },
    { title: 'Lesson 4', youtubeId: 'jNQXAC9IVRw' },
    { title: 'Lesson 5', youtubeId: 'dQw4w9WgXcQ' },
    { title: 'Lesson 6', youtubeId: 'jNQXAC9IVRw' },
    { title: 'Lesson 7', youtubeId: 'dQw4w9WgXcQ' },
    { title: 'Lesson 8', youtubeId: 'jNQXAC9IVRw' },
    { title: 'Lesson 9', youtubeId: 'dQw4w9WgXcQ' },
    { title: 'Lesson 10', youtubeId: 'jNQXAC9IVRw' },
    { title: 'Lesson 11', youtubeId: 'dQw4w9WgXcQ' },
    { title: 'Lesson 12', youtubeId: 'jNQXAC9IVRw' },
    { title: 'Lesson 13', youtubeId: 'dQw4w9WgXcQ' },
    { title: 'Lesson 14', youtubeId: 'jNQXAC9IVRw' },
    { title: 'Lesson 15', youtubeId: 'dQw4w9WgXcQ' },
    { title: 'Lesson 16', youtubeId: 'jNQXAC9IVRw' },
    { title: 'Lesson 17', youtubeId: 'dQw4w9WgXcQ' },
    { title: 'Lesson 18', youtubeId: 'jNQXAC9IVRw' },
    { title: 'Lesson 19', youtubeId: 'dQw4w9WgXcQ' },
    { title: 'Lesson 20', youtubeId: 'jNQXAC9IVRw' },
    { title: 'Lesson 21', youtubeId: 'dQw4w9WgXcQ' },
    { title: 'Lesson 22', youtubeId: 'jNQXAC9IVRw' },
    { title: 'Lesson 23', youtubeId: 'dQw4w9WgXcQ' },
    { title: 'Lesson 24', youtubeId: 'jNQXAC9IVRw' },
    { title: 'Lesson 25', youtubeId: 'dQw4w9WgXcQ' }
  ];

  selectedLesson = this.lessons[0];
  videoUrl!: SafeResourceUrl;

  constructor(
    private sanitizer: DomSanitizer,
    private location: Location
  ) {
    this.loadVideo(this.selectedLesson.youtubeId);
  }

  selectLesson(lesson: any): void {
    this.selectedLesson = lesson;
    this.loadVideo(lesson.youtubeId);
  }

  loadVideo(videoId: string): void {
    this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube.com/embed/${videoId}`
    );
  }

  goBack(): void {
    this.location.back();
  }
}
