// src/app/portal/layout/footer/footer.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-portal-footer',
  standalone: true,
  imports: [CommonModule, RouterModule, NzIconModule],
  template: `
    <footer class="bg-gray-900 text-white mt-auto">
      <div class="container mx-auto px-4 py-12">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <!-- Company Info -->
          <div>
            <h3 class="text-xl font-bold mb-4 flex items-center">
              <span nz-icon nzType="shop" nzTheme="outline" class="mr-2"></span>
              E-Shop
            </h3>
            <p class="text-gray-400 mb-4">
              Your one-stop destination for all shopping needs. Quality products at affordable prices.
            </p>
            <div class="flex space-x-4">
              <a href="#" class="text-gray-400 hover:text-white transition-colors">
                <span nz-icon nzType="facebook" nzTheme="outline"></span>
              </a>
              <a href="#" class="text-gray-400 hover:text-white transition-colors">
                <span nz-icon nzType="twitter" nzTheme="outline"></span>
              </a>
              <a href="#" class="text-gray-400 hover:text-white transition-colors">
                <span nz-icon nzType="instagram" nzTheme="outline"></span>
              </a>
              <a href="#" class="text-gray-400 hover:text-white transition-colors">
                <span nz-icon nzType="youtube" nzTheme="outline"></span>
              </a>
            </div>
          </div>

          <!-- Quick Links -->
          <div>
            <h4 class="text-lg font-semibold mb-6">Quick Links</h4>
            <ul class="space-y-3">
              <li>
                <a routerLink="/portal/products" class="text-gray-400 hover:text-white transition-colors">
                  Products
                </a>
              </li>
              <li>
                <a routerLink="/portal/categories" class="text-gray-400 hover:text-white transition-colors">
                  Categories
                </a>
              </li>
              <li>
                <a routerLink="/portal/deals" class="text-gray-400 hover:text-white transition-colors">
                  Today's Deals
                </a>
              </li>
              <li>
                <a routerLink="/about" class="text-gray-400 hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a routerLink="/contact" class="text-gray-400 hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <!-- Customer Service -->
          <div>
            <h4 class="text-lg font-semibold mb-6">Customer Service</h4>
            <ul class="space-y-3">
              <li>
                <a routerLink="/faq" class="text-gray-400 hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a routerLink="/shipping" class="text-gray-400 hover:text-white transition-colors">
                  Shipping Policy
                </a>
              </li>
              <li>
                <a routerLink="/returns" class="text-gray-400 hover:text-white transition-colors">
                  Returns & Refunds
                </a>
              </li>
              <li>
                <a routerLink="/privacy" class="text-gray-400 hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a routerLink="/terms" class="text-gray-400 hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          <!-- Newsletter -->
          <div>
            <h4 class="text-lg font-semibold mb-6">Stay Updated</h4>
            <p class="text-gray-400 mb-4">
              Subscribe to our newsletter for the latest updates and exclusive offers.
            </p>
            <div class="flex">
              <input
                type="email"
                placeholder="Your email"
                class="flex-1 px-4 py-2 rounded-l-lg border-0 focus:ring-2 focus:ring-primary-500 text-gray-900"
              />
              <button
                nz-button
                nzType="primary"
                class="rounded-l-none"
              >
                Subscribe
              </button>
            </div>
            <p class="text-gray-500 text-sm mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>

        <!-- Copyright -->
        <div class="border-t border-gray-800 mt-12 pt-8 text-center">
          <p class="text-gray-400">
            &copy; {{ currentYear }} E-Shop. All rights reserved.
          </p>
          <p class="text-gray-500 text-sm mt-2">
            This is a demo e-commerce application built with Angular 20.
          </p>
        </div>
      </div>
    </footer>
  `
})
export class PortalFooterComponent {
  currentYear = new Date().getFullYear();
}