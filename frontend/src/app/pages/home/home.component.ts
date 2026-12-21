import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  selectedLife = 0;
  showTranslation = false;
  readonly lifeTopics = [
    {
      tab: 'Housing',
      mark: 'WG',
      title: 'Find a room. Build a home.',
      word: 'die Wohngemeinschaft',
      meaning: 'A shared apartment, usually called a WG.',
      description:
        'Explore student residences, shared flats, and private rentals. Start your search early and ask your Studierendenwerk or international office about local options.',
      tips: [
        'Compare the total monthly rent, utilities, deposit, and contract duration.',
        'Verify the listing and landlord before sending money or personal documents.',
        'Ask about the move-in confirmation needed for address registration.',
      ],
      task: 'Make a housing shortlist and note application dates.',
      phrase: 'Ist das Zimmer noch frei?',
      translation: 'Is the room still available?',
      source: 'DAAD housing guide',
      url: 'https://www.daad.de/en/studying-in-germany/living-in-germany/renting/',
    },
    {
      tab: 'Health insurance',
      mark: '+',
      title: 'Get your cover sorted early.',
      word: 'die Krankenversicherung',
      meaning: 'Health insurance.',
      description:
        'Confirm which cover is accepted for your studies before enrolment. Existing cover, student status, and personal circumstances can affect the options available to you.',
      tips: [
        'Ask your university how proof of insurance must be submitted.',
        'Check with an insurer whether your existing cover is recognised and what it includes.',
        'Compare coverage and conditions before choosing public or private insurance; ask about future switching rules.',
      ],
      task: 'Confirm the insurance process with your university and insurer.',
      phrase: 'Welche Unterlagen brauchen Sie?',
      translation: 'Which documents do you need?',
      source: 'DAAD health insurance guide',
      url: 'https://www.daad.de/en/studying-in-germany/living-in-germany/health-insurance/',
    },
    {
      tab: 'Transport',
      mark: '↗',
      title: 'Your city is yours to explore.',
      word: 'das Semesterticket',
      meaning: 'A student transport ticket for the semester.',
      description:
        'Get to know your route to campus before your first class. Your university or student council can explain whether a semester ticket is included or available.',
      tips: [
        'Check your ticket’s validity area, activation, and any ID requirements.',
        'Check train categories: local transport tickets do not automatically cover long-distance services.',
        'Save a route to campus and check the last connection home.',
      ],
      task: 'Check your student ticket and plan your first campus journey.',
      phrase: 'Fährt dieser Bus zur Universität?',
      translation: 'Does this bus go to the university?',
      source: 'VRR student ticket guide',
      url: 'https://www.vrr.de/en/tickets-fares/germany-semester-ticket/',
    },
    {
      tab: 'Banking',
      mark: '€',
      title: 'Make everyday payments simpler.',
      word: 'das Girokonto',
      meaning: 'A current account for day-to-day payments.',
      description:
        'Compare accounts for rent, shopping, and regular payments. A current account and a blocked account serve different purposes; check how each fits your situation.',
      tips: [
        'Compare monthly fees, card costs, cash withdrawals, and account conditions.',
        'Ask the bank which identity, address, and student documents it requires.',
        'Track direct debits and recurring payments, and keep your PIN and login details private.',
      ],
      task: 'Compare account terms and prepare the requested documents.',
      phrase: 'Ich möchte ein Konto eröffnen.',
      translation: 'I would like to open an account.',
      source: 'TU Dortmund banking guide',
      url: 'https://international.tu-dortmund.de/en/incomings/degree-seeking-students/formalities/bank-account/',
    },
    {
      tab: 'Everyday life',
      mark: 'HALLO',
      title: 'Small routines. A real sense of belonging.',
      word: 'der Alltag',
      meaning: 'Everyday life, from the supermarket to campus.',
      description:
        'Build a rhythm beyond lectures: cook with flatmates, explore campus groups, and practise a little German during everyday errands.',
      tips: [
        'Check local shop opening hours and plan your groceries ahead.',
        'Ask your flatmates about recycling, shared chores, and house rules.',
        'Try a language tandem or campus club, and ask about student discounts.',
      ],
      task: 'Choose one campus activity and try one German conversation.',
      phrase: 'Wollen wir zusammen lernen?',
      translation: 'Shall we study together?',
      source: 'Frankfurt School arrival guide',
      url: 'https://www.frankfurt-school.de/en/international-student-guide/arriving-in-germany',
    },
  ];
  get life() {
    return this.lifeTopics[this.selectedLife];
  }
  selectLife(index: number): void {
    if (!this.lifeTopics[index]) return;
    this.selectedLife = index;
    this.showTranslation = false;
  }
}
