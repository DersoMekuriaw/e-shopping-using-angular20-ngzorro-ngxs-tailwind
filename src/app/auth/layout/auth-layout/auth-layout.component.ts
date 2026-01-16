// src/app/auth/layout/auth-layout/auth-layout.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col">
      <!-- Header -->
      <header class="py-6 px-4 sm:px-6 lg:px-8">
        <div class="max-w-7xl mx-auto">
          <a 
            routerLink="/" 
            class="inline-flex items-center text-2xl font-bold text-primary-600 hover:text-primary-700 transition-colors"
          >
            <span class="mr-2">🛍️</span>
            E-Shop
          </a>
        </div>
      </header>

      <!-- Main Content -->
      <main class="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div class="w-full max-w-md">
          <div class="bg-white rounded-2xl shadow-xl p-8">
            <router-outlet></router-outlet>
          </div>
          
          <!-- Footer Links -->
          <div class="mt-8 text-center space-y-4">
            <p class="text-gray-600 text-sm">
              By continuing, you agree to our 
              <a routerLink="/terms" class="text-primary-600 hover:underline">Terms</a> 
              and 
              <a routerLink="/privacy" class="text-primary-600 hover:underline">Privacy Policy</a>
            </p>
            <p class="text-gray-600 text-sm">
              © {{currentYear}} E-Shop. All rights reserved.
            </p>
          </div>
        </div>
      </main>
    </div>
  `
})
export class AuthLayoutComponent {
  currentYear = new Date().getFullYear();
}