import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { filter, Subscription } from 'rxjs';

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './nav-bar.component.html',
  styleUrls: ['./nav-bar.component.css']
})
export class NavBarComponent {
  isRouteEntering = false;
  showNavLinks = false;
  private navigationSubscription: Subscription;

  constructor(private router: Router) {
    this.showNavLinks = this.shouldShowNavLinks(this.router.url);
    this.navigationSubscription = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.showNavLinks = this.shouldShowNavLinks(event.urlAfterRedirects);
      });
  }

  private shouldShowNavLinks(url: string): boolean {
    return url !== '/' && url !== '/welcome';
  }

  onRouteActivate(): void {
    this.isRouteEntering = false;
    requestAnimationFrame(() => {
      this.isRouteEntering = true;
    });
  }

  closeMenu(): void {
    const toggle = document.getElementById('nav-toggle') as HTMLInputElement;
    if (toggle) {
      toggle.checked = false;
    }
  }

  ngOnDestroy(): void {
    this.navigationSubscription.unsubscribe();
  }
}
