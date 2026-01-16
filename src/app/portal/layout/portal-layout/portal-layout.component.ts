// src/app/portal/layout/portal-layout/portal-layout.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { PortalHeaderComponent } from '../header/header.component';
import { PortalFooterComponent } from '../footer/footer.component';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import { UiStore } from '../../../core/services/state/ui.store';

@Component({
  selector: 'app-portal-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    PortalHeaderComponent,
    PortalFooterComponent,
    LoadingSpinnerComponent
  ],
  template: `
    <div class="min-h-screen flex flex-col">
      <app-portal-header></app-portal-header>
      
      <main class="flex-1">
        <router-outlet></router-outlet>
      </main>
      
      <app-portal-footer></app-portal-footer>
      
      <!-- Global Loading Indicator -->
      @if (isLoading()) {
        <app-loading-spinner 
          [fullScreen]="true"
          message="Loading..."
        ></app-loading-spinner>
      }
    </div>
  `
})
export class PortalLayoutComponent implements OnInit {
  isLoading = this.uiStore.isLoading;

  constructor(
    private router: Router,
    private uiStore: UiStore
  ) {}

  ngOnInit(): void {
    // Scroll to top on route changes
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        window.scrollTo(0, 0);
      });
  }
}