import {
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent implements OnInit, OnDestroy {
  menuOpen = false;
  @ViewChild('menuToggle') menuToggle?: ElementRef<HTMLButtonElement>;
  private navigationSubscription?: Subscription;

  constructor(private router: Router) {}
  ngOnInit(): void {
    this.navigationSubscription = this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) this.closeMenu();
    });
  }
  ngOnDestroy(): void {
    this.navigationSubscription?.unsubscribe();
  }
  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }
  closeMenu(): void {
    this.menuOpen = false;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (!this.menuOpen) return;
    this.closeMenu();
    this.menuToggle?.nativeElement.focus();
  }
  @HostListener('window:resize')
  onResize(): void {
    if (!window.matchMedia('(max-width: 700px)').matches) this.closeMenu();
  }
}
