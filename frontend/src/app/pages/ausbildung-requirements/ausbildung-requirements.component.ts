import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

interface AusbildungRequirementTopic {
  title: string;
  shortText: string;
  description: string;
  youtubeId: string;
}

@Component({
  selector: 'app-ausbildung-requirements',
  templateUrl: './ausbildung-requirements.component.html',
  styleUrls: ['./ausbildung-requirements.component.css']
})
export class AusbildungRequirementsComponent {
  topics: AusbildungRequirementTopic[] = [
    {
      title: 'German Language Level',
      shortText: 'A2, B1, or B2 requirement.',
      description: 'Learn which German level is usually expected for Ausbildung applications and why B1 or B2 is often helpful.',
      youtubeId: 'dQw4w9WgXcQ'
    },
    {
      title: 'School Certificate',
      shortText: 'Educational background.',
      description: 'Understand what kind of school certificate may be needed and why recognition or translation can be important.',
      youtubeId: 'jNQXAC9IVRw'
    },
    {
      title: 'CV / Lebenslauf',
      shortText: 'German-style CV basics.',
      description: 'Learn what to include in a German CV, such as education, work experience, language skills, and contact details.',
      youtubeId: 'dQw4w9WgXcQ'
    },
    {
      title: 'Motivation Letter',
      shortText: 'Why this Ausbildung?',
      description: 'Understand how to explain your interest in the Ausbildung position and why the company should choose you.',
      youtubeId: 'jNQXAC9IVRw'
    },
    {
      title: 'Required Documents',
      shortText: 'Documents checklist.',
      description: 'Learn about common documents such as passport, certificates, CV, motivation letter, language certificate, and photos.',
      youtubeId: 'dQw4w9WgXcQ'
    },
    {
      title: 'Age and Eligibility',
      shortText: 'Who can apply?',
      description: 'Learn about general eligibility, age expectations, and why requirements can differ depending on the company and profession.',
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

  selectTopic(topic: AusbildungRequirementTopic): void {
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
