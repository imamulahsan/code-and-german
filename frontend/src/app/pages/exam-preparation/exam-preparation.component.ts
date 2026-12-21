import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Subscription } from 'rxjs';
import {
  EXAM_SKILLS,
  ExamSkill,
  ExamSkillId,
  ExamVideo,
} from './exam-preparation.data';

@Component({
  selector: 'app-exam-preparation',
  templateUrl: './exam-preparation.component.html',
  styleUrls: ['./exam-preparation.component.css'],
})
export class ExamPreparationComponent implements OnInit, OnDestroy {
  readonly skills = EXAM_SKILLS;
  skill: ExamSkill = this.skills[0];
  selectedVideo: ExamVideo | null = null;
  videoUrl: SafeResourceUrl | null = null;
  private routeSubscription?: Subscription;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private sanitizer: DomSanitizer,
  ) {}
  ngOnInit(): void {
    this.routeSubscription = this.route.queryParamMap.subscribe((params) => {
      const next =
        this.skills.find((item) => item.id === params.get('skill')) ??
        this.skills[0];
      if (next.id !== this.skill.id) this.stopVideo();
      this.skill = next;
    });
  }
  ngOnDestroy(): void {
    this.routeSubscription?.unsubscribe();
  }
  selectSkill(id: ExamSkillId): void {
    if (!this.skills.some((item) => item.id === id)) return;
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { skill: id },
      queryParamsHandling: 'merge',
    });
  }
  playVideo(video: ExamVideo): void {
    if (!this.skill.videos.includes(video) || !this.isAvailable(video)) return;
    this.selectedVideo = video;
    this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube-nocookie.com/embed/${video.youtubeId}?rel=0`,
    );
  }
  stopVideo(): void {
    this.selectedVideo = null;
    this.videoUrl = null;
  }
  isAvailable(video: ExamVideo): boolean {
    return !!video.youtubeId && /^[a-zA-Z0-9_-]{11}$/.test(video.youtubeId);
  }
  get availableVideoCount(): number {
    return this.skill.videos.filter((video) => this.isAvailable(video)).length;
  }
}
