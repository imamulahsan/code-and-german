import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

interface AusbildungApplicationTopic {
  title: string;
  shortText: string;
  description: string;
  youtubeId: string;
}

@Component({
  selector: 'app-ausbildung-application',
  templateUrl: './ausbildung-application.component.html',
  styleUrls: ['./ausbildung-application.component.css']
})
export class AusbildungApplicationComponent {
  topics: AusbildungApplicationTopic[] = [
    {
      title: 'Where to Find Ausbildung',
      shortText: 'Websites, companies, and job portals.',
      description: 'Learn where to search for Ausbildung positions, including company websites, job portals, and official platforms.',
      youtubeId: 'dQw4w9WgXcQ'
    },
    {
      title: 'How to Apply',
      shortText: 'Email and online applications.',
      description: 'Understand how to submit applications through company websites, email, and Ausbildung portals.',
      youtubeId: 'jNQXAC9IVRw'
    },
    {
      title: 'Application Documents',
      shortText: 'CV, letter, certificates.',
      description: 'Learn which documents are usually needed before sending an Ausbildung application.',
      youtubeId: 'dQw4w9WgXcQ'
    },
    {
      title: 'Writing a Motivation Letter',
      shortText: 'Explain your interest clearly.',
      description: 'Learn how to write a simple and focused motivation letter for an Ausbildung application.',
      youtubeId: 'jNQXAC9IVRw'
    },
    {
      title: 'Interview Preparation',
      shortText: 'Common questions and answers.',
      description: 'Prepare for common Ausbildung interview questions and learn how to answer confidently in German.',
      youtubeId: 'dQw4w9WgXcQ'
    },
    {
      title: 'After Getting an Offer',
      shortText: 'Contract, visa, and next steps.',
      description: 'Learn what to do after receiving an Ausbildung offer, including contract, visa preparation, and travel planning.',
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

  selectTopic(topic: AusbildungApplicationTopic): void {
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
