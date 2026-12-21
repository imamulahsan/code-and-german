import { CommonModule } from '@angular/common';
import {
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';

type PathwayCategory =
  | 'all'
  | 'work'
  | 'qualifications'
  | 'experience'
  | 'family';
interface GermanyPathway {
  id: string;
  category: Exclude<PathwayCategory, 'all'>;
  title: string;
  subtitle: string;
  tag: string;
  description: string;
  checks: string[];
  nextStep: string;
  sourceLabel: string;
  sourceUrl: string;
}

@Component({
  selector: 'app-pathways-germany',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './pathways-germany.component.html',
  styleUrl: './pathways-germany.component.css',
})
export class PathwaysGermanyComponent implements OnInit, OnDestroy {
  readonly categories = [
    { id: 'all' as const, name: 'All pathways' },
    { id: 'work' as const, name: 'Work & career' },
    { id: 'qualifications' as const, name: 'Qualifications & research' },
    { id: 'experience' as const, name: 'Language & exchange' },
    { id: 'family' as const, name: 'Family' },
  ];
  selectedCategory: PathwayCategory = 'all';
  selectedPathwayId = 'qualified-work';
  readonly savedPathways = new Set<string>();
  readonly pathways: readonly GermanyPathway[] = [
    {
      id: 'qualified-work',
      category: 'work',
      title: 'Skilled Employment',
      subtitle: 'Bring your professional skills.',
      tag: 'QUALIFIED WORK',
      description:
        'Explore the work route for people with a recognised vocational qualification or a comparable academic qualification and a suitable qualified job offer.',
      checks: [
        'Check your qualification and whether your profession requires a licence.',
        'Review the job offer and the current requirements for the work route.',
      ],
      nextStep:
        'Compare the official work-visa guidance with your qualification and job offer.',
      sourceLabel: 'Make it in Germany — qualified professionals',
      sourceUrl:
        'https://www.make-it-in-germany.com/en/visa-recognition/visa-types/qualified-professionals',
    },
    {
      id: 'eu-blue-card',
      category: 'work',
      title: 'EU Blue Card',
      subtitle: 'Explore a qualification-based career route.',
      tag: 'QUALIFIED EMPLOYMENT',
      description:
        'The EU Blue Card is an employment-based residence option with specific qualification, job, and salary conditions. Check the rules for your profession and circumstances.',
      checks: [
        'Check whether your qualification or permitted professional-experience route fits.',
        'Use the current official salary thresholds and job requirements.',
      ],
      nextStep:
        'Read the official Blue Card criteria before comparing them with a job offer.',
      sourceLabel: 'Make it in Germany — EU Blue Card',
      sourceUrl:
        'https://www.make-it-in-germany.com/en/visa-recognition/visa-types/eu-blue-card',
    },
    {
      id: 'opportunity-card',
      category: 'work',
      title: 'Opportunity Card',
      subtitle: 'Explore a route for job searching.',
      tag: 'JOB SEARCH',
      description:
        'The Opportunity Card provides a job-search route for eligible applicants. It has qualification and financial conditions, with different assessment routes.',
      checks: [
        'Check whether you qualify through recognised qualifications or the points-based route.',
        'Review funding, language, and permitted work conditions for your situation.',
      ],
      nextStep:
        'Use the official guidance to understand the requirements before planning travel.',
      sourceLabel: 'Make it in Germany — Opportunity Card',
      sourceUrl:
        'https://www.make-it-in-germany.com/en/visa-recognition/opportunity-card/job-search',
    },
    {
      id: 'experienced-workers',
      category: 'work',
      title: 'Experienced Professionals',
      subtitle: 'Put your work experience in focus.',
      tag: 'PROFESSIONAL EXPERIENCE',
      description:
        'Explore the route for professionally experienced workers in non-regulated occupations. Its qualification, experience, job, and pay conditions differ from other work routes.',
      checks: [
        'Check whether your planned occupation is non-regulated.',
        'Review the official qualification, work-experience, and employment conditions.',
      ],
      nextStep:
        'Match the official experienced-worker requirements with your records and prospective job.',
      sourceLabel: 'Make it in Germany — experienced workers',
      sourceUrl:
        'https://www.make-it-in-germany.com/en/visa-recognition/visa-types/professionally-experienced-workers',
    },
    {
      id: 'self-employment',
      category: 'work',
      title: 'Self-Employment & Freelancing',
      subtitle: 'Build a professional project of your own.',
      tag: 'BUSINESS / FREELANCE',
      description:
        'Starting a business and working in a liberal profession can involve different conditions. Explore the appropriate self-employment route for your planned activity.',
      checks: [
        'Clarify whether your activity is a business or an eligible freelance profession.',
        'Check financing, livelihood, and any professional permissions you need.',
      ],
      nextStep:
        'Review the official route and seek relevant business or professional advice.',
      sourceLabel: 'Make it in Germany — self-employment',
      sourceUrl:
        'https://www.make-it-in-germany.com/en/visa-recognition/visa-types/other/self-employment',
    },
    {
      id: 'recognition-partnership',
      category: 'qualifications',
      title: 'Recognition Partnership',
      subtitle: 'Connect employment with recognition.',
      tag: 'QUALIFICATION RECOGNITION',
      description:
        'A recognition partnership can allow eligible applicants to work with an employer while pursuing recognition of a foreign qualification in Germany.',
      checks: [
        'Check the qualification, job offer, language, and partnership requirements.',
        'Confirm what recognition steps and employer support are needed for your profession.',
      ],
      nextStep:
        'Read the official partnership guidance together with your prospective employer.',
      sourceLabel: 'Make it in Germany — recognition partnership',
      sourceUrl:
        'https://www.make-it-in-germany.com/en/looking-for-foreign-professionals/entry-employment/visa-requirements/recognition-partnership',
    },
    {
      id: 'research',
      category: 'qualifications',
      title: 'Research',
      subtitle: 'Bring your questions to a new setting.',
      tag: 'RESEARCH ACTIVITY',
      description:
        'Explore research opportunities and the residence route associated with your research activity. Research employment and a degree-based doctoral programme can involve different arrangements.',
      checks: [
        'Check the research institution, proposed activity, and hosting or employment documents.',
        'Confirm which entry and residence route matches the actual arrangement.',
      ],
      nextStep:
        'Contact the host institution and use the official research guidance to plan the next steps.',
      sourceLabel: 'Make it in Germany — research',
      sourceUrl:
        'https://www.make-it-in-germany.com/en/working-in-germany/research',
    },
    {
      id: 'language-course',
      category: 'experience',
      title: 'German Language Course',
      subtitle: 'Make language learning your focus.',
      tag: 'TEMPORARY LEARNING',
      description:
        'An intensive German course can have a dedicated language-acquisition route. A course preparing you for study or training may instead belong to a different residence purpose.',
      checks: [
        'Check the course intensity, funding, insurance, and applicable residence purpose.',
        'Review the limits and conditions of the permit rather than assuming it automatically leads to employment.',
      ],
      nextStep:
        'Confirm the appropriate route before booking a course or making travel plans.',
      sourceLabel: 'Make it in Germany — language acquisition',
      sourceUrl:
        'https://www.make-it-in-germany.com/en/visa-recognition/visa-types/other/language-acquisition',
    },
    {
      id: 'au-pair',
      category: 'experience',
      title: 'Au Pair',
      subtitle: 'Experience daily life with a host family.',
      tag: 'TEMPORARY CULTURAL EXCHANGE',
      description:
        'An au-pair stay is a time-limited cultural exchange involving life with a host family and help with childcare. It has its own conditions and responsibilities.',
      checks: [
        'Check age, language, host-family, and nationality-related entry conditions.',
        'Read the agreement, duties, insurance arrangements, and support options.',
      ],
      nextStep:
        'Read the Federal Employment Agency guidance and the relevant German mission’s visa instructions.',
      sourceLabel: 'Federal Employment Agency — au pair',
      sourceUrl:
        'https://www.arbeitsagentur.de/unternehmen/arbeitskraefte/au-pair',
    },
    {
      id: 'voluntary-service',
      category: 'experience',
      title: 'Voluntary Service',
      subtitle: 'Contribute to a community project.',
      tag: 'TIME-LIMITED SERVICE',
      description:
        'Explore structured voluntary service, such as the Federal Voluntary Service. A placement is distinct from ordinary employment and has its own participation and entry requirements.',
      checks: [
        'Check the recognised placement, service agreement, and support arrangements.',
        'Review the official information for foreign volunteers and your visa situation.',
      ],
      nextStep:
        'Read the Federal Voluntary Service guidance and contact a suitable host organisation.',
      sourceLabel: 'Federal Voluntary Service — foreign volunteers',
      sourceUrl:
        'https://www.bundesfreiwilligendienst.de/bundesfreiwilligendienst/a-bis-z',
    },
    {
      id: 'working-holiday',
      category: 'experience',
      title: 'Working Holiday',
      subtitle: 'Discover a time-limited exchange option.',
      tag: 'NATIONALITY-DEPENDENT',
      description:
        'Working Holiday programmes are available to eligible nationals of participating countries. This is a temporary stay with programme-specific rules, not a general work visa.',
      checks: [
        'Check whether your nationality and age fit an applicable programme.',
        'Read the permitted work, stay, funds, and insurance conditions.',
      ],
      nextStep:
        'Use the Federal Foreign Office guidance and the German mission responsible for your application.',
      sourceLabel: 'Federal Foreign Office — Working Holiday',
      sourceUrl:
        'https://www.auswaertiges-amt.de/en/visa-service/buergerservice/faq/06-workingholiday/606672',
    },
    {
      id: 'family-reunification',
      category: 'family',
      title: 'Family Reunification',
      subtitle: 'Explore joining eligible family members.',
      tag: 'FAMILY CONNECTION',
      description:
        'Family reunification depends on the relationship, the family member’s nationality or residence status, and the applicable rules. Different family situations need different checks.',
      checks: [
        'Identify the official guidance for your relationship and the family member’s status.',
        'Check the required documents and any applicable language or financial conditions.',
      ],
      nextStep:
        'Read the relevant official family-reunification guidance and contact the responsible German mission.',
      sourceLabel: 'Make it in Germany — family reunification',
      sourceUrl:
        'https://www.make-it-in-germany.com/en/visa-recognition/family-reunification',
    },
  ];
  @ViewChild('routeDetails') private routeDetails?: ElementRef<HTMLElement>;
  private routeSubscription?: Subscription;
  constructor(
    private route: ActivatedRoute,
    private router: Router,
  ) {}
  ngOnInit(): void {
    this.routeSubscription = this.route.queryParamMap.subscribe((params) => {
      this.selectedCategory =
        this.categories.find((item) => item.id === params.get('category'))
          ?.id ?? 'all';
      this.selectedPathwayId =
        this.visiblePathways.find((item) => item.id === params.get('pathway'))
          ?.id ?? this.visiblePathways[0].id;
    });
  }
  ngOnDestroy(): void {
    this.routeSubscription?.unsubscribe();
  }
  get visiblePathways(): readonly GermanyPathway[] {
    return this.pathways.filter(
      (item) =>
        this.selectedCategory === 'all' ||
        item.category === this.selectedCategory,
    );
  }
  get selectedPathway(): GermanyPathway {
    return this.pathways.find((item) => item.id === this.selectedPathwayId)!;
  }
  get categoryName(): string {
    return this.categories.find((item) => item.id === this.selectedCategory)!
      .name;
  }
  get progress(): number {
    return (this.savedPathways.size / this.pathways.length) * 100;
  }
  categoryCount(id: PathwayCategory): number {
    return this.pathways.filter((item) => id === 'all' || item.category === id)
      .length;
  }
  selectCategory(id: PathwayCategory): void {
    const first = this.pathways.find(
      (item) => id === 'all' || item.category === id,
    );
    if (!first) return;
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { category: id, pathway: first.id },
      queryParamsHandling: 'merge',
    });
  }
  selectPathway(id: string): void {
    if (!this.visiblePathways.some((item) => item.id === id)) return;
    void this.router
      .navigate([], {
        relativeTo: this.route,
        queryParams: { category: this.selectedCategory, pathway: id },
        queryParamsHandling: 'merge',
      })
      .then(() => {
        const reduceMotion = window.matchMedia(
          '(prefers-reduced-motion: reduce)',
        ).matches;
        this.routeDetails?.nativeElement.scrollIntoView({
          behavior: reduceMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      });
  }
  toggleSaved(): void {
    if (this.savedPathways.has(this.selectedPathwayId))
      this.savedPathways.delete(this.selectedPathwayId);
    else this.savedPathways.add(this.selectedPathwayId);
  }
}
