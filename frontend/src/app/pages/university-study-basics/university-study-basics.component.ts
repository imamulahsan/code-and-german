import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

interface UniversityStudyTopic {
  title: string;
  shortText: string;
  description: string;
  youtubeId: string;
}

@Component({
  selector: 'app-university-study-basics',
  templateUrl: './university-study-basics.component.html',
  styleUrls: ['./university-study-basics.component.css']
})
export class UniversityStudyBasicsComponent {
  topics: UniversityStudyTopic[] = [
    {
      title: 'Why Study in Germany?',
      shortText: 'Benefits and opportunities.',
      description: 'Learn why many international students choose Germany for higher education, career opportunities, and affordable study options.',
      youtubeId: 'dQw4w9WgXcQ'
    },
    {
      title: 'Types of Universities',
      shortText: 'University vs FH.',
      description: 'Understand the difference between Universität, Hochschule, and University of Applied Sciences in Germany.',
      youtubeId: 'jNQXAC9IVRw'
    },
    {
      title: 'Bachelor vs Master',
      shortText: 'Degree structure.',
      description: 'Learn the basic difference between Bachelor’s and Master’s programs and how long they usually take.',
      youtubeId: 'dQw4w9WgXcQ'
    },
    {
      title: 'Semester System',
      shortText: 'Winter and summer intake.',
      description: 'Understand how the German academic year works, including winter semester, summer semester, and application timelines.',
      youtubeId: 'jNQXAC9IVRw'
    },
    {
      title: 'Tuition Fees',
      shortText: 'Public vs private universities.',
      description: 'Learn about tuition fees, semester contribution, and the difference between public and private universities.',
      youtubeId: 'dQw4w9WgXcQ'
    },
    {
      title: 'Student Life',
      shortText: 'Living and studying in Germany.',
      description: 'Get an overview of student life, part-time work, housing, public transport, and basic living costs.',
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

  selectTopic(topic: UniversityStudyTopic): void {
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
