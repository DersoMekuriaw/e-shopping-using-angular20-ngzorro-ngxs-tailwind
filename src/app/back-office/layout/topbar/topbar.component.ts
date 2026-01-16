// src/app/back-office/layout/topbar/topbar.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzBadgeModule } from 'ng-zorro-antd/badge';
import { NzDropDownModule } from 'ng-zorro-antd/dropdown';
import { NzInputModule } from 'ng-zorro-antd/input';
import { AuthStore } from '../../../core/services/state/auth.store';

@Component({
  selector: 'app-admin-topbar',
  standalone: true,
  imports: [
    CommonModule,
    NzIconModule,
    NzBadgeModule,
    NzDropDownModule,
    NzInputModule
  ],
  template: `
    <nz-header class="bg-white border-b px-6">
      <div class="flex items-center justify-between h-16">
        <!-- Left Side -->
        <div class="flex items-center space-x-4">
          <!-- Sidebar Toggle -->
          <button
            nz-button
            nzType="text"
            (click)="toggleSidebar.emit()"
            class="text-xl"
          >
            <span nz-icon [nzType]="sidebarCollapsed ? 'menu-unfold' : 'menu-fold'" nzTheme="outline"></span>
          </button>

          <!-- Search -->
          <div class="hidden md:block w-64">
            <nz-input-group [nzSuffix]="suffixTemplate">
              <input
                nz-input
                placeholder="Search..."
                [(ngModel)]="searchQuery"
                (keyup.enter)="search()"
              />
            </nz-input-group>
            <ng-template #suffixTemplate>
              <span nz-icon nzType="search" nzTheme="outline"></span>
            </ng-template>
          </div>
        </div>

        <!-- Right Side -->
        <div class="flex items-center space-x-4">
          <!-- Notifications -->
          <div nz-dropdown [nzDropdownMenu]="notificationMenu" nzPlacement="bottomRight">
            <button nz-button nzType="text" class="relative">
              <span nz-icon nzType="bell" nzTheme="outline" class="text-xl"></span>
              <nz-badge [nzCount]="5" class="absolute -top-1 -right-1"></nz-badge>
            </button>
          </div>

          <nz-dropdown-menu #notificationMenu="nzDropdownMenu">
            <div class="w-80 p-4">
              <div class="flex items-center justify-between mb-4">
                <h4 class="font-semibold">Notifications</h4>
                <button nz-button nzType="link" nzSize="small">Mark all as read</button>
              </div>
              <div class="space-y-3">
                <div class="p-3 bg-blue-50 rounded-lg">
                  <p class="text-sm font-medium">New order received</p>
                  <p class="text-xs text-gray-500">Order #12345 from John Doe</p>
                </div>
                <div class="p-3 bg-green-50 rounded-lg">
                  <p class="text-sm font-medium">Payment confirmed</p>
                  <p class="text-xs text-gray-500">Order #12346 payment received</p>
                </div>
              </div>
            </div>
          </nz-dropdown-menu>

          <!-- User Menu -->
          <div nz-dropdown [nzDropdownMenu]="userMenu" nzPlacement="bottomRight">
            <div class="flex items-center space-x-3 cursor-pointer">
              <div class="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                <span nz-icon nzType="user" nzTheme="outline" class="text-primary-600"></span>
              </div>
              <div class="hidden md:block">
                <p class="text-sm font-medium">{{ user()?.firstName }} {{ user()?.lastName }}</p>
                <p class="text-xs text-gray-500">{{ user()?.role }}</p>
              </div>
            </div>
          </div>

          <nz-dropdown-menu #userMenu="nzDropdownMenu">
            <ul nz-menu class="w-48">
              <li nz-menu-item>
                <a routerLink="/portal/profile">
                  <span nz-icon nzType="user" nzTheme="outline" class="mr-2"></span>
                  Profile
                </a>
              </li>
              <li nz-menu-item>
                <a routerLink="/back-office/settings">
                  <span nz-icon nzType="setting" nzTheme="outline" class="mr-2"></span>
                  Settings
                </a>
              </li>
              <li nz-menu-divider></li>
              <li nz-menu-item (click)="goToPortal()">
                <span nz-icon nzType="shop" nzTheme="outline" class="mr-2"></span>
                View Store
              </li>
              <li nz-menu-divider></li>
              <li nz-menu-item (click)="logout()">
                <span nz-icon nzType="logout" nzTheme="outline" class="mr-2"></span>
                Logout
              </li>
            </ul>
          </nz-dropdown-menu>
        </div>
      </div>
    </nz-header>
  `
})
export class AdminTopbarComponent {
  @Input() sidebarCollapsed = false;
  @Output() toggleSidebar = new EventEmitter<void>();

  searchQuery = '';
  user = this.authStore.user;

  constructor(
    private authStore: AuthStore,
    private router: Router
  ) {}

  search(): void {
    // Implement search functionality
    console.log('Searching:', this.searchQuery);
  }

  goToPortal(): void {
    this.router.navigate(['/portal']);
  }

  logout(): void {
    this.authStore.logout();
  }
}