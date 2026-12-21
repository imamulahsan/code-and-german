import { showMobileContent } from '../../shared/mobile-navigation';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';

type TrainingSectionId = 'basics' | 'requirements' | 'application';
interface TrainingTopic {
  id: string;
  section: TrainingSectionId;
  title: string;
  shortText: string;
  description: string;
  steps: string[];
  sourceLabel: string;
  sourceUrl: string;
}

@Component({
  selector: 'app-ausbildung',
  templateUrl: './ausbildung.component.html',
  styleUrl: './ausbildung.component.css',
})
export class AusbildungComponent implements OnInit, OnDestroy {
  readonly sections = [
    {
      id: 'basics' as const,
      number: '01',
      name: 'Ausbildung Basics',
      label: 'EXPLORE PRACTICAL LEARNING',
      description:
        'Training models, everyday learning, and your career interests.',
    },
    {
      id: 'requirements' as const,
      number: '02',
      name: 'Requirements',
      label: 'KNOW WHAT TO CHECK',
      description: 'Language, school certificates, eligibility, and documents.',
    },
    {
      id: 'application' as const,
      number: '03',
      name: 'Application',
      label: 'TURN INTEREST INTO ACTION',
      description: 'Find a position, prepare your application, and get ready.',
    },
  ];
  selectedSection: TrainingSectionId = 'basics';
  selectedTopicId = 'what-is-ausbildung';
  readonly exploredTopics = new Set<string>();
  readonly topics: readonly TrainingTopic[] = [
    {
      id: 'what-is-ausbildung',
      section: 'basics',
      title: 'What is Ausbildung?',
      shortText: 'A practical route into a profession.',
      description:
        'Ausbildung means vocational training. Explore how learning a profession can connect practical experience with structured teaching.',
      steps: [
        'Choose a profession that interests you and explore its everyday tasks.',
        'Read how that profession is taught and which qualification it leads to.',
      ],
      sourceLabel: 'Make it in Germany — vocational training',
      sourceUrl:
        'https://www.make-it-in-germany.com/en/study-vocational-training/training-in-germany',
    },
    {
      id: 'training-types',
      section: 'basics',
      title: 'Types of Ausbildung',
      shortText: 'Find the training model that fits.',
      description:
        'Dual training combines learning in a company with vocational school. School-based routes are organised differently, so compare the model for your chosen profession.',
      steps: [
        'Check whether the programme is dual or school-based.',
        'Ask how classroom learning and practical experience are organised.',
      ],
      sourceLabel: 'Make it in Germany — training models',
      sourceUrl:
        'https://www.make-it-in-germany.com/en/study-vocational-training/training-in-germany/what-is-it',
    },
    {
      id: 'duration-salary',
      section: 'basics',
      title: 'Duration & Salary',
      shortText: 'Understand the commitment and budget.',
      description:
        'Duration and payment depend on the occupation and training model. Read the advertised arrangement and compare it with your expected living costs.',
      steps: [
        'Check the start date, training length, and payment details in the offer.',
        'Plan for housing, transport, insurance, and day-to-day expenses.',
      ],
      sourceLabel: 'Make it in Germany — training structure',
      sourceUrl:
        'https://www.make-it-in-germany.com/en/study-vocational-training/training-in-germany/what-is-it',
    },
    {
      id: 'who-can-apply',
      section: 'basics',
      title: 'Who Can Apply?',
      shortText: 'Start with your own background.',
      description:
        'Explore the entry criteria for the profession, company, or training school you are considering. Your qualifications and application route matter.',
      steps: [
        'Compare your education and experience with the advertised criteria.',
        'Check separately whether visa or recognition steps apply to your situation.',
      ],
      sourceLabel: 'Make it in Germany — requirements',
      sourceUrl:
        'https://www.make-it-in-germany.com/en/study-vocational-training/training-in-germany/requirements',
    },
    {
      id: 'language-overview',
      section: 'basics',
      title: 'German Language Level',
      shortText: 'German for work, school, and everyday life.',
      description:
        'Build the language skills you will use with colleagues, teachers, and customers. Check the level and evidence requested for your specific training opportunity.',
      steps: [
        'Practise introducing yourself and explaining why the profession interests you.',
        'Record the language requirements in each vacancy or school listing.',
      ],
      sourceLabel: 'Make it in Germany — language and training',
      sourceUrl:
        'https://www.make-it-in-germany.com/en/study-vocational-training/training-in-germany/requirements',
    },
    {
      id: 'why-ausbildung',
      section: 'basics',
      title: 'Why Choose Ausbildung?',
      shortText: 'Connect your strengths with practical work.',
      description:
        'Think about how you like to learn and the work you would enjoy doing. Compare vocational training with other routes before choosing your next step.',
      steps: [
        'List the practical tasks and working environments that appeal to you.',
        'Compare the learning format, qualification, and future options.',
      ],
      sourceLabel: 'Make it in Germany — study or training',
      sourceUrl:
        'https://www.make-it-in-germany.com/en/study-vocational-training',
    },
    {
      id: 'language-requirements',
      section: 'requirements',
      title: 'German Language Level',
      shortText: 'Match the certificate to the opportunity.',
      description:
        'Check the language level and certificate accepted by the employer or training school. B1 practice does not replace the entry requirements of a specific profession or visa route.',
      steps: [
        'Ask which certificates are accepted and when evidence is needed.',
        'Check any separate language requirements in the official visa guidance.',
      ],
      sourceLabel: 'Make it in Germany — training requirements',
      sourceUrl:
        'https://www.make-it-in-germany.com/en/study-vocational-training/training-in-germany/requirements',
    },
    {
      id: 'school-certificate',
      section: 'requirements',
      title: 'School Certificate',
      shortText: 'Check how your education is assessed.',
      description:
        'Ask which school certificates the training provider expects. Translation and recognition procedures can depend on the training model and your background.',
      steps: [
        'Check the employer or school instructions for international certificates.',
        'Ask the relevant official service whether recognition is needed for your route.',
      ],
      sourceLabel: 'Make it in Germany — entry requirements',
      sourceUrl:
        'https://www.make-it-in-germany.com/en/study-vocational-training/training-in-germany/requirements',
    },
    {
      id: 'cv',
      section: 'requirements',
      title: 'CV / Lebenslauf',
      shortText: 'Make your experience easy to understand.',
      description:
        'Prepare a clear CV that shows your education, practical experience, language skills, and contact details. Tailor it to the training position.',
      steps: [
        'Present your education and experience in a consistent, readable order.',
        'Check dates, spelling, and contact details before submitting.',
      ],
      sourceLabel: 'Federal Employment Agency — application documents',
      sourceUrl:
        'https://www.arbeitsagentur.de/bildung/bewerbung/bewerbungsunterlagen',
    },
    {
      id: 'motivation',
      section: 'requirements',
      title: 'Motivation Letter',
      shortText: 'Explain why this profession and provider.',
      description:
        'Where a cover or motivation letter is requested, explain your interest with concrete examples from your own experience.',
      steps: [
        'Connect your strengths with the work described in the vacancy.',
        'Explain why you want to train with this particular company or school.',
      ],
      sourceLabel: 'Federal Employment Agency — application documents',
      sourceUrl:
        'https://www.arbeitsagentur.de/bildung/bewerbung/bewerbungsunterlagen',
    },
    {
      id: 'required-documents',
      section: 'requirements',
      title: 'Required Documents',
      shortText: 'Build a checklist for each opportunity.',
      description:
        'Use the employer or school checklist rather than assuming every application needs the same documents. Keep visa documents as a separate task.',
      steps: [
        'Check the requested CV, certificates, language evidence, and file formats.',
        'Confirm whether translations, copies, or additional evidence are requested.',
      ],
      sourceLabel: 'Federal Employment Agency — application documents',
      sourceUrl:
        'https://www.arbeitsagentur.de/bildung/bewerbung/bewerbungsunterlagen',
    },
    {
      id: 'eligibility',
      section: 'requirements',
      title: 'Age and Eligibility',
      shortText: 'Keep training and visa rules distinct.',
      description:
        'Separate employer or school selection criteria from immigration requirements. A visa for seeking a training place is a different route from a visa for an existing training offer.',
      steps: [
        'Check the exact training opportunity and the visa route that applies to you.',
        'Use current official guidance instead of assuming one age rule applies everywhere.',
      ],
      sourceLabel: 'Make it in Germany — vocational training visa',
      sourceUrl:
        'https://www.make-it-in-germany.com/en/visa-recognition/visa-types/training',
    },
    {
      id: 'find-training',
      section: 'application',
      title: 'Where to Find Ausbildung',
      shortText: 'Build a shortlist of real opportunities.',
      description:
        'Explore company career pages and official training-search services. Read the full listing to understand the role and application instructions.',
      steps: [
        'Save the vacancy link, contact person, start date, and deadline.',
        'Compare the location, daily tasks, and training model.',
      ],
      sourceLabel: 'Federal Employment Agency — find a training place',
      sourceUrl:
        'https://www.arbeitsagentur.de/bildung/ausbildung/ausbildungsplatz-finden',
    },
    {
      id: 'how-to-apply',
      section: 'application',
      title: 'How to Apply',
      shortText: 'Follow the route in the vacancy.',
      description:
        'Use the application channel requested by the company or training school, whether that is an online portal or an email application.',
      steps: [
        'Read the submission instructions and deadline carefully.',
        'Keep the confirmation and a record of what you submitted.',
      ],
      sourceLabel: 'Federal Employment Agency — application process',
      sourceUrl:
        'https://www.arbeitsagentur.de/bildung/bewerbung/bewerbungsprozess-ausbildung',
    },
    {
      id: 'application-documents',
      section: 'application',
      title: 'Application Documents',
      shortText: 'Review the complete package.',
      description:
        'Before submitting, compare your application with the vacancy checklist and make sure each file is clear, complete, and correctly named.',
      steps: [
        'Check that your CV and supporting documents refer to the correct position.',
        'Open every attachment and check its readability and requested format.',
      ],
      sourceLabel: 'Federal Employment Agency — application documents',
      sourceUrl:
        'https://www.arbeitsagentur.de/bildung/bewerbung/bewerbungsunterlagen',
    },
    {
      id: 'writing-motivation',
      section: 'application',
      title: 'Writing a Motivation Letter',
      shortText: 'Show your interest in your own words.',
      description:
        'If a letter is requested, make it specific to the profession and provider. Use your own examples rather than copying a generic application.',
      steps: [
        'Explain what attracts you to the tasks and training environment.',
        'Give a concrete example of a relevant strength, project, or experience.',
      ],
      sourceLabel: 'Federal Employment Agency — simple application guide',
      sourceUrl:
        'https://web.arbeitsagentur.de/bildung/einfach-erklaert/schritt6-bewerben-einfach',
    },
    {
      id: 'interview',
      section: 'application',
      title: 'Interview Preparation',
      shortText: 'Get comfortable telling your story.',
      description:
        'Practise explaining your interest, experience, and questions in German. Learn about the company and the profession before the conversation.',
      steps: [
        'Prepare examples of your strengths and what you want to learn.',
        'Ask about daily tasks, supervision, vocational school, and the next steps.',
      ],
      sourceLabel: 'Federal Employment Agency — selection process',
      sourceUrl:
        'https://www.arbeitsagentur.de/bildung/bewerbung/bewerbungsprozess-ausbildung',
    },
    {
      id: 'after-offer',
      section: 'application',
      title: 'After Getting an Offer',
      shortText: 'Turn the offer into a practical plan.',
      description:
        'Read the training contract carefully and clarify any questions with the provider. Plan housing, insurance, and the entry steps that apply to your situation.',
      steps: [
        'Confirm the start date, training arrangements, and requested documents.',
        'Check current official visa guidance before making travel commitments.',
      ],
      sourceLabel: 'Make it in Germany — vocational training visa',
      sourceUrl:
        'https://www.make-it-in-germany.com/en/visa-recognition/visa-types/training',
    },
  ];
  private routeSubscription?: Subscription;
  constructor(
    private route: ActivatedRoute,
    private router: Router,
  ) {}
  ngOnInit(): void {
    this.routeSubscription = this.route.queryParamMap.subscribe((params) => {
      const section =
        this.sections.find((item) => item.id === params.get('section'))?.id ??
        'basics';
      if (section !== this.selectedSection) {
        this.selectedSection = section;
        this.selectedTopicId = this.visibleTopics[0].id;
      }
    });
  }
  ngOnDestroy(): void {
    this.routeSubscription?.unsubscribe();
  }
  get section() {
    return this.sections.find((item) => item.id === this.selectedSection)!;
  }
  get visibleTopics(): readonly TrainingTopic[] {
    return this.topics.filter(
      (topic) => topic.section === this.selectedSection,
    );
  }
  get selectedTopic(): TrainingTopic {
    return this.topics.find((topic) => topic.id === this.selectedTopicId)!;
  }
  get progress(): number {
    return (this.exploredTopics.size / this.topics.length) * 100;
  }
  selectSection(id: TrainingSectionId): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { section: id },
      queryParamsHandling: 'merge',
    });
  }
  selectTopic(topic: TrainingTopic, target?: HTMLElement): void {
    if (topic.section !== this.selectedSection) return;
    this.selectedTopicId = topic.id;
    showMobileContent(target);
  }
  toggleExplored(): void {
    if (this.exploredTopics.has(this.selectedTopicId))
      this.exploredTopics.delete(this.selectedTopicId);
    else this.exploredTopics.add(this.selectedTopicId);
  }
}
