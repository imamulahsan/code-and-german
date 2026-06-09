import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

interface UniversityRequirementTopic {
  title: string;
  shortText: string;
  description: string;
  youtubeId: string;
}

@Component({
  selector: 'app-university-study-requirements',
  templateUrl: './university-study-requirements.component.html',
  styleUrls: ['./university-study-requirements.component.css']
})
export class UniversityStudyRequirementsComponent {
  topics: UniversityRequirementTopic[] = [
    {
      title: 'Academic Requirements',
      shortText: 'School or university certificates.',
      description: 'Learn which academic certificates may be needed for Bachelor’s or Master’s study in Germany.',
      youtubeId: 'dQw4w9WgXcQ'
    },
    {
      title: 'Language Requirements',
      shortText: 'German or English programs.',
      description: 'Understand when you need German language certificates and when English certificates like IELTS or TOEFL may be required.',
      youtubeId: 'jNQXAC9IVRw'
    },
    {
      title: 'GPA / Grades',
      shortText: 'Minimum grade expectations.',
      description: 'Learn how grades can affect admission and why requirements differ between universities and programs.',
      youtubeId: 'dQw4w9WgXcQ'
    },
    {
      title: 'APS Certificate',
      shortText: 'Required for some countries.',
      description: 'Learn what APS is and why applicants from some countries may need it before applying for a German student visa.',
      youtubeId: 'jNQXAC9IVRw'
    },
    {
      title: 'Blocked Account',
      shortText: 'Proof of financial resources.',
      description: 'Understand the blocked account concept and why it is commonly used as proof of funds for a German student visa.',
      youtubeId: 'dQw4w9WgXcQ'
    },
    {
      title: 'Required Documents',
      shortText: 'Basic application checklist.',
      description: 'Learn about common documents such as passport, certificates, transcripts, CV, motivation letter, language certificate, and proof of funds.',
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

  selectTopic(topic: UniversityRequirementTopic): void {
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
