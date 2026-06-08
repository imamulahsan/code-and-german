import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-b1-netzwerk-exercisebook',
  templateUrl: './b1-netzwerk-exercisebook.component.html',
  styleUrls: ['./b1-netzwerk-exercisebook.component.css']
})
export class B1NetzwerkExercisebookComponent {
  chapters = [
    { title: 'Chapter 1', youtubeId: 'dQw4w9WgXcQ' },
    { title: 'Chapter 2', youtubeId: 'jNQXAC9IVRw' },
    { title: 'Chapter 3', youtubeId: 'dQw4w9WgXcQ' },
    { title: 'Chapter 4', youtubeId: 'jNQXAC9IVRw' },
    { title: 'Chapter 5', youtubeId: 'dQw4w9WgXcQ' },
    { title: 'Chapter 6', youtubeId: 'jNQXAC9IVRw' },
    { title: 'Chapter 7', youtubeId: 'dQw4w9WgXcQ' },
    { title: 'Chapter 8', youtubeId: 'jNQXAC9IVRw' },
    { title: 'Chapter 9', youtubeId: 'dQw4w9WgXcQ' },
    { title: 'Chapter 10', youtubeId: 'jNQXAC9IVRw' },
    { title: 'Chapter 11', youtubeId: 'dQw4w9WgXcQ' },
    { title: 'Chapter 12', youtubeId: 'jNQXAC9IVRw' }
  ];

  selectedChapter = this.chapters[0];
  videoUrl!: SafeResourceUrl;

  constructor(
    private sanitizer: DomSanitizer,
    private location: Location
  ) {
    this.loadVideo(this.selectedChapter.youtubeId);
  }

  selectChapter(chapter: any): void {
    this.selectedChapter = chapter;
    this.loadVideo(chapter.youtubeId);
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
