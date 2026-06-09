import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

interface AusbildungTopic {
  title: string;
  shortText: string;
  description: string;
  youtubeId: string;
}

@Component({
  selector: 'app-ausbildung-basics',
  templateUrl: './ausbildung-basics.component.html',
  styleUrls: ['./ausbildung-basics.component.css']
})
export class AusbildungBasicsComponent {
  topics: AusbildungTopic[] = [
    {
      title: 'What is Ausbildung?',
      shortText: 'Basic meaning and structure.',
      description: 'Understand what vocational training in Germany means and how it combines school and company training.',
      youtubeId: 'dQw4w9WgXcQ'
    },
    {
      title: 'Types of Ausbildung',
      shortText: 'Dual and school-based training.',
      description: 'Learn the difference between dual Ausbildung and school-based Ausbildung.',
      youtubeId: 'jNQXAC9IVRw'
    },
    {
      title: 'Duration & Salary',
      shortText: 'How long it takes and payment basics.',
      description: 'Most Ausbildung programs take 2 to 3.5 years. In many dual programs, trainees receive a monthly salary.',
      youtubeId: 'dQw4w9WgXcQ'
    },
    {
      title: 'Who Can Apply?',
      shortText: 'Eligibility basics.',
      description: 'Learn who can apply for Ausbildung and what basic educational background is usually expected.',
      youtubeId: 'jNQXAC9IVRw'
    },
    {
      title: 'German Language Level',
      shortText: 'A2, B1, or B2?',
      description: 'Understand which German language level is commonly expected for Ausbildung applications.',
      youtubeId: 'dQw4w9WgXcQ'
    },
    {
      title: 'Why Choose Ausbildung?',
      shortText: 'Benefits and future options.',
      description: 'Ausbildung can lead to practical skills, job experience, salary during training, and future work opportunities in Germany.',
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

  selectTopic(topic: AusbildungTopic): void {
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
