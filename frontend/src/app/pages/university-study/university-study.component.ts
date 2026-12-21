import { showMobileContent } from '../../shared/mobile-navigation';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';

type StudySectionId = 'basics' | 'requirements' | 'application';
interface StudyTopic {
  id: string;
  section: StudySectionId;
  title: string;
  shortText: string;
  description: string;
  steps: string[];
  sourceLabel: string;
  sourceUrl: string;
}

@Component({
  selector: 'app-university-study',
  templateUrl: './university-study.component.html',
  styleUrl: './university-study.component.css',
})
export class UniversityStudyComponent implements OnInit, OnDestroy {
  readonly sections = [
    {
      id: 'basics' as const,
      number: '01',
      name: 'Study Basics',
      label: 'EXPLORE THE POSSIBILITIES',
      description: 'Degrees, universities, semesters, and student life.',
    },
    {
      id: 'requirements' as const,
      number: '02',
      name: 'Requirements',
      label: 'KNOW WHAT TO CHECK',
      description: 'Qualifications, language, documents, and finances.',
    },
    {
      id: 'application' as const,
      number: '03',
      name: 'Application',
      label: 'PLAN YOUR NEXT MOVE',
      description: 'Find programmes, prepare your application, and get ready.',
    },
  ];
  selectedSection: StudySectionId = 'basics';
  selectedTopicId = 'why-germany';
  readonly exploredTopics = new Set<string>();
  readonly topics: readonly StudyTopic[] = [
    {
      id: 'why-germany',
      section: 'basics',
      title: 'Why Study in Germany?',
      shortText: 'Your ambitions. Your next chapter.',
      description:
        'Start with what matters to you: your subject, learning style, career interests, and the kind of place you want to call home.',
      steps: [
        'Write down what you want from your degree and student experience.',
        'Compare programme content and support for international students.',
      ],
      sourceLabel: 'Make it in Germany — studying',
      sourceUrl:
        'https://www.make-it-in-germany.com/en/study-vocational-training/studying-in-germany',
    },
    {
      id: 'university-types',
      section: 'basics',
      title: 'Types of Universities',
      shortText: 'Find a learning environment that fits.',
      description:
        'Look beyond a university name. Compare the balance of research, practical learning, and subject specialisation in the programmes you find.',
      steps: [
        'Explore universities and universities of applied sciences.',
        'Read the curriculum and look for projects, placements, and research opportunities.',
      ],
      sourceLabel: 'Make it in Germany — studying',
      sourceUrl:
        'https://www.make-it-in-germany.com/en/study-vocational-training/studying-in-germany',
    },
    {
      id: 'degrees',
      section: 'basics',
      title: 'Bachelor vs Master',
      shortText: 'Choose the right degree route.',
      description:
        'Check which degree route matches your previous education, then read the entry criteria and course structure for that exact programme.',
      steps: [
        'Compare the required previous qualifications.',
        'Check modules, degree length, teaching language, and the final qualification.',
      ],
      sourceLabel: 'DAAD — requirements overview',
      sourceUrl:
        'https://www.daad.de/en/studying-in-germany/requirements/overview/',
    },
    {
      id: 'semesters',
      section: 'basics',
      title: 'Semester System',
      shortText: 'Plan around your programme.',
      description:
        'Check whether your chosen programme starts in the winter semester, summer semester, or both. Its own application calendar is what matters.',
      steps: [
        'Record the intake and teaching dates for each shortlisted programme.',
        'Keep the application deadline separate from the semester start date.',
      ],
      sourceLabel: 'uni-assist — application periods',
      sourceUrl: 'https://www.uni-assist.de/en/faqs/get-information/',
    },
    {
      id: 'fees',
      section: 'basics',
      title: 'Tuition Fees',
      shortText: 'See the full cost of studying.',
      description:
        'Compare tuition, semester contributions, and everyday living costs. Check your chosen university rather than assuming every programme has the same fees.',
      steps: [
        'Check the university fee page for your programme and applicant group.',
        'Build a budget for housing, insurance, food, transport, and study materials.',
      ],
      sourceLabel: 'DAAD — costs and finances',
      sourceUrl:
        'https://www.daad.de/en/studying-in-germany/living-in-germany/finances/',
    },
    {
      id: 'student-life',
      section: 'basics',
      title: 'Student Life',
      shortText: 'Make room for life beyond lectures.',
      description:
        'Think about the everyday side of university: a place to live, ways to meet people, and support when you need it.',
      steps: [
        'Explore student housing and the university international office.',
        'Look for study groups, language exchanges, and student societies.',
      ],
      sourceLabel: 'Make it in Germany — studying',
      sourceUrl:
        'https://www.make-it-in-germany.com/en/study-vocational-training/studying-in-germany',
    },
    {
      id: 'academic',
      section: 'requirements',
      title: 'Academic Requirements',
      shortText: 'Start with your qualifications.',
      description:
        'Check whether your previous qualifications meet the entry route for the degree you want. The university decides its programme-specific admission requirements.',
      steps: [
        'Check recognition of your school or university qualifications.',
        'Ask the admissions office about any preparatory route or subject prerequisites.',
      ],
      sourceLabel: 'DAAD — requirements overview',
      sourceUrl:
        'https://www.daad.de/en/studying-in-germany/requirements/overview/',
    },
    {
      id: 'language',
      section: 'requirements',
      title: 'Language Requirements',
      shortText: 'Match the certificate to the course.',
      description:
        'B1 is a learning milestone, not a universal university entry requirement. Check the teaching language and accepted certificates for your exact programme.',
      steps: [
        'Record the required level, accepted tests, and certificate deadlines.',
        'Check whether proof is needed when applying or at enrolment.',
      ],
      sourceLabel: 'DAAD — requirements overview',
      sourceUrl:
        'https://www.daad.de/en/studying-in-germany/requirements/overview/',
    },
    {
      id: 'grades',
      section: 'requirements',
      title: 'GPA / Grades',
      shortText: 'Read the programme criteria carefully.',
      description:
        'Find out how your chosen programme evaluates academic results. Avoid treating one university’s grade threshold as a rule for every course.',
      steps: [
        'Read the admission rules for your subject and degree level.',
        'Ask how international grades are assessed and what supporting records are required.',
      ],
      sourceLabel: 'DAAD — requirements overview',
      sourceUrl:
        'https://www.daad.de/en/studying-in-germany/requirements/overview/',
    },
    {
      id: 'aps',
      section: 'requirements',
      title: 'APS Certificate',
      shortText: 'Check whether this applies to you.',
      description:
        'Check whether an APS certificate applies to your educational background and application route before planning your documents and timeline.',
      steps: [
        'Use the university guidance and the relevant official APS or embassy information.',
        'Check the procedure and timing before paying for any document service.',
      ],
      sourceLabel: 'uni-assist — get information',
      sourceUrl: 'https://www.uni-assist.de/en/faqs/get-information/',
    },
    {
      id: 'funding',
      section: 'requirements',
      title: 'Blocked Account',
      shortText: 'Plan your proof of funding.',
      description:
        'A blocked account is one possible way to show financial resources for a study visa. Check which evidence and current amounts apply to your situation.',
      steps: [
        'Review the current official visa guidance and accepted funding evidence.',
        'Keep tuition and your everyday budget separate from formal proof-of-funding requirements.',
      ],
      sourceLabel: 'Make it in Germany — study visa',
      sourceUrl:
        'https://www.make-it-in-germany.com/en/visa-recognition/visa-types/studying',
    },
    {
      id: 'documents',
      section: 'requirements',
      title: 'Required Documents',
      shortText: 'Build a checklist for each application.',
      description:
        'Use each university’s checklist to organise your certificates, transcripts, language evidence, and any additional documents it requests.',
      steps: [
        'Check translation, certification, and document-format instructions.',
        'Compare the university checklist with any separate visa or enrolment checklist.',
      ],
      sourceLabel: 'uni-assist — how to apply',
      sourceUrl: 'https://www.uni-assist.de/en/how-to-apply/',
    },
    {
      id: 'find-programmes',
      section: 'application',
      title: 'Finding Programs',
      shortText: 'Turn your interests into a shortlist.',
      description:
        'Search by subject, degree, and teaching language. Open each programme’s own page to check what you would actually study.',
      steps: [
        'Save the programme URL and contact details.',
        'Note entry criteria, costs, intake, and the application route.',
      ],
      sourceLabel: 'Make it in Germany — studying',
      sourceUrl:
        'https://www.make-it-in-germany.com/en/study-vocational-training/studying-in-germany',
    },
    {
      id: 'choose-universities',
      section: 'application',
      title: 'Choosing Universities',
      shortText: 'Compare the details that matter.',
      description:
        'Compare your shortlist using the curriculum, city, support services, costs, and entry criteria, rather than a university name alone.',
      steps: [
        'Create a side-by-side comparison of your options.',
        'Check housing, travel, and the university international office.',
      ],
      sourceLabel: 'Make it in Germany — studying',
      sourceUrl:
        'https://www.make-it-in-germany.com/en/study-vocational-training/studying-in-germany',
    },
    {
      id: 'uni-assist',
      section: 'application',
      title: 'uni-assist Application',
      shortText: 'Check the correct application route.',
      description:
        'Some universities use uni-assist. Where a VPD is required, you still need to submit your application to the university using that documentation.',
      steps: [
        'Check whether your programme uses uni-assist, VPD, or another route.',
        'Allow time for document review and the university’s own deadline.',
      ],
      sourceLabel: 'uni-assist — VPD procedure',
      sourceUrl:
        'https://www.uni-assist.de/en/how-to-apply/plan-your-application/vpd/',
    },
    {
      id: 'direct-application',
      section: 'application',
      title: 'Direct University Application',
      shortText: 'Follow your university’s instructions.',
      description:
        'If the university directs you to its own application portal, follow that route and read the programme instructions before submitting.',
      steps: [
        'Check which portal applies to your applicant group.',
        'Keep a copy of the submission confirmation and check for follow-up requests.',
      ],
      sourceLabel: 'uni-assist — application guidance',
      sourceUrl: 'https://www.uni-assist.de/en/how-to-apply/',
    },
    {
      id: 'deadlines',
      section: 'application',
      title: 'Application Deadlines',
      shortText: 'Make a calendar you can trust.',
      description:
        'Deadlines are set by the university and can vary by course and applicant background. Use the deadline for your exact application.',
      steps: [
        'Record document, language-test, and application deadlines separately.',
        'If you need a VPD, plan for the additional university application step.',
      ],
      sourceLabel: 'uni-assist — application deadlines',
      sourceUrl: 'https://www.uni-assist.de/en/faqs/get-information/',
    },
    {
      id: 'after-admission',
      section: 'application',
      title: 'After Admission',
      shortText: 'From an offer to your first lecture.',
      description:
        'Read the conditions in your admission letter and plan enrolment, housing, insurance, and any visa steps that apply to you.',
      steps: [
        'Check the university enrolment deadline and required evidence.',
        'Review official entry guidance and contact the international office with questions.',
      ],
      sourceLabel: 'Make it in Germany — study visa',
      sourceUrl:
        'https://www.make-it-in-germany.com/en/visa-recognition/visa-types/studying',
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
  get visibleTopics(): readonly StudyTopic[] {
    return this.topics.filter(
      (topic) => topic.section === this.selectedSection,
    );
  }
  get selectedTopic(): StudyTopic {
    return this.topics.find((topic) => topic.id === this.selectedTopicId)!;
  }
  get progress(): number {
    return (this.exploredTopics.size / this.topics.length) * 100;
  }
  selectSection(id: StudySectionId): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { section: id },
      queryParamsHandling: 'merge',
    });
  }
  selectTopic(topic: StudyTopic, target?: HTMLElement): void {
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
