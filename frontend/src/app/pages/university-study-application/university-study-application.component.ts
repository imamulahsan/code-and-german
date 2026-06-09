import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

interface UniversityApplicationTopic {
  title: string;
  shortText: string;
  description: string;
  youtubeId: string;
}

@Component({
  selector: 'app-university-study-application',
  templateUrl: './university-study-application.component.html',
  styleUrls: ['./university-study-application.component.css']
})
export class UniversityStudyApplicationComponent {
  topics: UniversityApplicationTopic[] = [
    {
      title: 'Finding Programs',
      shortText: 'Search Bachelor and Master programs.',
      description: 'Learn how to find suitable German university programs based on subject, language, tuition fees, and admission requirements.',
      youtubeId: 'dQw4w9WgXcQ'
    },
    {
      title: 'Choosing Universities',
      shortText: 'Shortlist your best options.',
      description: 'Understand how to compare universities, locations, deadlines, fees, and course requirements before applying.',
      youtubeId: 'jNQXAC9IVRw'
    },
    {
      title: 'uni-assist Application',
      shortText: 'Apply through uni-assist.',
      description: 'Learn what uni-assist is, when universities use it, and how to prepare your application documents.',
      youtubeId: 'dQw4w9WgXcQ'
    },
    {
      title: 'Direct University Application',
      shortText: 'Apply on university portals.',
      description: 'Some universities accept applications directly through their own portals. Learn how this process usually works.',
      youtubeId: 'jNQXAC9IVRw'
    },
    {
      title: 'Application Deadlines',
      shortText: 'Winter and summer intake.',
      description: 'Learn about common application periods for winter semester and summer semester, and why deadlines differ by university.',
      youtubeId: 'dQw4w9WgXcQ'
    },
    {
      title: 'After Admission',
      shortText: 'Admission letter, visa, and enrollment.',
      description: 'Learn what to do after receiving an admission letter, including blocked account, health insurance, visa appointment, and enrollment.',
      youtubeId: 'jNQXAC9IVRw'
    }
  ];

  selectedTopic = this.topics[0];
  videoUrl!: SafeResourceUrl;

  constructor(
    private sanitizer: DomSanitizer,
    private location: Location
  ) {
    this.loadVideo(this.selectedTopic.youtubeId);
  }

  selectTopic(topic: UniversityApplicationTopic): void {
    this.selectedTopic = topic;
    this.loadVideo(topic.youtubeId);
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
