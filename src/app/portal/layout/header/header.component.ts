// src/app/portal/layout/header/header.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzBadgeModule } from 'ng-zorro-antd/badge';
import { NzDropDownModule } from 'ng-zorro-antd/dropdown';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { AuthStore } from '../../../core/services/state/auth.store';
import { CartStore } from '../../../core/services/state/cart.store';

@Component({
  selector: 'app-portal-header',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    NzIconModule,
    NzBadgeModule,
    NzDropDownModule,
    NzInputModule,
    NzButtonModule
  ],
  template: `
    <header class="sticky top-0 z-50 bg-white shadow-sm border-b">
      <div class="container mx-auto px-4">
        <div class="flex items-center justify-between h-16">
          <!-- Logo -->
          <div class="flex items-center">
            <a 
              routerLink="/portal" 
              class="text-xl font-bold text-primary-600 flex items-center"
            >
              <span nz-icon nzType="shop" nzTheme="outline" class="mr-2"></span>
              E-Shop
            </a>
          </div>

          <!-- Desktop Navigation -->
          <nav class="hidden md:flex items-center space-x-6">
            <a 
              routerLink="/portal" 
              routerLinkActive="text-primary-600 font-medium"
              class="text-gray-700 hover:text-primary-600 transition-colors"
            >
              Home
            </a>
            <a 
              routerLink="/portal/products" 
              routerLinkActive="text-primary-600 font-medium"
              class="text-gray-700 hover:text-primary-600 transition-colors"
            >
              Products
            </a>
            <a 
              routerLink="/portal/categories" 
              routerLinkActive="text-primary-600 font-medium"
              class="text-gray-700 hover:text-primary-600 transition-colors"
            >
              Categories
            </a>
            <a 
              routerLink="/portal/deals" 
              routerLinkActive="text-primary-600 font-medium"
              class="text-gray-700 hover:text-primary-600 transition-colors"
            >
              Deals
            </a>
          </nav>

          <!-- Search Bar (Desktop) -->
          <div class="hidden lg:block flex-1 max-w-lg mx-8">
            <div class="relative">
              <input
                type="text"
                placeholder="Search products..."
                class="w-full px-4 py-2 pl-10 pr-4 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                [(ngModel)]="searchQuery"
                (keyup.enter)="search()"
              />
              <span class="absolute left-3 top-2.5 text-gray-400">
                <span nz-icon nzType="search" nzTheme="outline"></span>
              </span>
            </div>
          </div>

          <!-- Right Actions -->
          <div class="flex items-center space-x-4">
            <!-- Mobile Search Toggle -->
            <button 
              class="lg:hidden"
              (click)="showMobileSearch = !showMobileSearch"
            >
              <span nz-icon nzType="search" nzTheme="outline"></span>
            </button>

            <!-- Wishlist -->
            <a routerLink="/portal/wishlist" class="relative">
              <span 
                nz-icon 
                nzType="heart" 
                nzTheme="outline" 
                class="text-xl text-gray-700 hover:text-primary-600"
              ></span>
              <nz-badge 
                [nzCount]="wishlistCount" 
                [nzOverflowCount]="99"
                class="absolute -top-2 -right-2"
              ></nz-badge>
            </a>

            <!-- Cart -->
            <a routerLink="/portal/cart" class="relative">
              <span 
                nz-icon 
                nzType="shopping-cart" 
                nzTheme="outline" 
                class="text-xl text-gray-700 hover:text-primary-600"
              ></span>
              <nz-badge 
                [nzCount]="cartItemCount()" 
                [nzOverflowCount]="99"
                class="absolute -top-2 -right-2"
              ></nz-badge>
            </a>

            <!-- User Menu -->
            @if (isAuthenticated()) {
              <div nz-dropdown [nzDropdownMenu]="userMenu" nzTrigger="click">
                <div class="flex items-center space-x-2 cursor-pointer">
                  <div class="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                    <span 
                      nz-icon 
                      nzType="user" 
                      nzTheme="outline" 
                      class="text-primary-600"
                    ></span>
                  </div>
                  <span class="hidden md:inline text-gray-700">
                    {{ user()?.firstName }}
                  </span>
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
                    <a routerLink="/portal/orders">
                      <span nz-icon nzType="ordered-list" nzTheme="outline" class="mr-2"></span>
                      Orders
                    </a>
                  </li>
                  <li nz-menu-item>
                    <a routerLink="/portal/wishlist">
                      <span nz-icon nzType="heart" nzTheme="outline" class="mr-2"></span>
                      Wishlist
                    </a>
                  </li>
                  <li nz-menu-divider></li>
                  @if (user()?.role === 'ADMIN') {
                    <li nz-menu-item>
                      <a routerLink="/back-office">
                        <span nz-icon nzType="dashboard" nzTheme="outline" class="mr-2"></span>
                        Admin Panel
                      </a>
                    </li>
                  }
                  <li nz-menu-item (click)="logout()">
                    <span nz-icon nzType="logout" nzTheme="outline" class="mr-2"></span>
                    Logout
                  </li>
                </ul>
              </nz-dropdown-menu>
            } @else {
              <div class="flex items-center space-x-2">
                <a 
                  routerLink="/auth/login" 
                  nz-button 
                  nzType="text"
                  class="text-gray-700"
                >
                  Sign In
                </a>
                <a 
                  routerLink="/auth/register" 
                  nz-button 
                  nzType="primary"
                >
                  Sign Up
                </a>
              </div>
            }
          </div>
        </div>

        <!-- Mobile Search -->
        @if (showMobileSearch) {
          <div class="lg:hidden py-4 border-t">
            <div class="relative">
              <input
                type="text"
                placeholder="Search products..."
                class="w-full px-4 py-2 pl-10 pr-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                [(ngModel)]="searchQuery"
                (keyup.enter)="search()"
              />
              <span class="absolute left-3 top-2.5 text-gray-400">
                <span nz-icon nzType="search" nzTheme="outline"></span>
              </span>
            </div>
          </div>
        }
      </div>
    </header>
  `
})
export class PortalHeaderComponent implements OnInit {
  searchQuery = '';
  showMobileSearch = false;
  wishlistCount = 0;
  
  // Store signals
  user = this.authStore.user;
  isAuthenticated = this.authStore.isAuthenticated;
  cartItemCount = this.cartStore.itemCount;

  constructor(
    private authStore: AuthStore,
    private cartStore: CartStore,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Load initial cart data
    this.cartStore.loadCart();
  }

  search(): void {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/portal/products'], {
        queryParams: { search: this.searchQuery }
      });
      this.searchQuery = '';
      this.showMobileSearch = false;
    }
  }

  logout(): void {
    this.authStore.logout();
  }
}