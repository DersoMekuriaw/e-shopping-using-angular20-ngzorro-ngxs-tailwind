// src/app/back-office/layout/admin-layout/admin-layout.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzBadgeModule } from 'ng-zorro-antd/badge';
import { NzDropDownModule } from 'ng-zorro-antd/dropdown';
import { AdminSidebarComponent } from '../sidebar/sidebar.component';
import { AdminTopbarComponent } from '../topbar/topbar.component';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import { UiStore } from '../../../core/services/state/ui.store';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    NzLayoutModule,
    NzMenuModule,
    NzIconModule,
    NzBadgeModule,
    NzDropDownModule,
    AdminSidebarComponent,
    AdminTopbarComponent,
    LoadingSpinnerComponent
  ],
  template: `
    <nz-layout class="min-h-screen">
      <!-- Sidebar -->
      <app-admin-sidebar
        [collapsed]="sidebarCollapsed"
        (toggleCollapse)="sidebarCollapsed = !sidebarCollapsed"
      ></app-admin-sidebar>

      <!-- Main Layout -->
      <nz-layout>
        <!-- Topbar -->
        <app-admin-topbar
          [sidebarCollapsed]="sidebarCollapsed"
          (toggleSidebar)="sidebarCollapsed = !sidebarCollapsed"
        ></app-admin-topbar>

        <!-- Content -->
        <nz-content class="p-6">
          <div class="bg-white rounded-lg shadow p-6 min-h-[calc(100vh-12rem)]">
            <router-outlet></router-outlet>
          </div>
        </nz-content>

        <!-- Footer -->
        <nz-footer class="text-center py-4 border-t">
          <p class="text-gray-600">
            © {{ currentYear }} E-Shop Admin Panel • v{{ version }}
          </p>
        </nz-footer>
      </nz-layout>
    </nz-layout>

    <!-- Global Loading Indicator -->
    @if (isLoading()) {
      <app-loading-spinner 
        [fullScreen]="true"
        message="Loading..."
      ></app-loading-spinner>
    }
  `
})
export class AdminLayoutComponent implements OnInit {
  sidebarCollapsed = false;
  currentYear = new Date().getFullYear();
  version = '1.0.0';
  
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