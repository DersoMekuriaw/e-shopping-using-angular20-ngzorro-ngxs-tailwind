// src/app/back-office/layout/sidebar/sidebar.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { NzIconModule } from 'ng-zorro-antd/icon';

interface MenuItem {
  title: string;
  icon: string;
  route: string;
  children?: MenuItem[];
  badge?: number;
  badgeColor?: string;
}

@Component({
  selector: 'app-admin-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, NzMenuModule, NzIconModule],
  template: `
    <nz-sider
      [nzCollapsed]="collapsed"
      [nzWidth]="256"
      [nzCollapsedWidth]="80"
      class="border-r"
    >
      <!-- Logo -->
      <div class="h-16 flex items-center justify-center border-b">
        @if (collapsed) {
          <div class="text-2xl text-primary-600">🏪</div>
        } @else {
          <div class="text-xl font-bold text-primary-600 flex items-center">
            <span nz-icon nzType="dashboard" nzTheme="outline" class="mr-2"></span>
            Admin Panel
          </div>
        }
      </div>

      <!-- Menu -->
      <nz-menu
        [nzInlineCollapsed]="collapsed"
        [nzMode]="collapsed ? 'vertical' : 'inline'"
        class="h-[calc(100vh-4rem)] border-0"
      >
        @for (item of menuItems; track item.title) {
          @if (item.children) {
            <nz-submenu
              [nzTitle]="item.title"
              [nzIcon]="item.icon"
            >
              @for (child of item.children; track child.title) {
                <li nz-menu-item [routerLink]="child.route">
                  <span nz-icon [nzType]="child.icon" nzTheme="outline" class="mr-2"></span>
                  <span>{{ child.title }}</span>
                  @if (child.badge) {
                    <nz-badge 
                      [nzCount]="child.badge" 
                      [nzStyle]="{ backgroundColor: child.badgeColor }"
                      class="ml-auto"
                    ></nz-badge>
                  }
                </li>
              }
            </nz-submenu>
          } @else {
            <li nz-menu-item [routerLink]="item.route">
              <span nz-icon [nzType]="item.icon" nzTheme="outline" class="mr-2"></span>
              <span>{{ item.title }}</span>
              @if (item.badge) {
                <nz-badge 
                  [nzCount]="item.badge" 
                  [nzStyle]="{ backgroundColor: item.badgeColor }"
                  class="ml-auto"
                ></nz-badge>
              }
            </li>
          }
        }
      </nz-menu>

      <!-- Collapse Button -->
      <div class="absolute bottom-0 w-full border-t p-4">
        <button
          nz-button
          nzType="text"
          nzBlock
          (click)="toggleCollapse.emit()"
          class="flex items-center justify-center"
        >
          <span nz-icon [nzType]="collapsed ? 'menu-unfold' : 'menu-fold'" nzTheme="outline"></span>
          @if (!collapsed) {
            <span class="ml-2">Collapse</span>
          }
        </button>
      </div>
    </nz-sider>
  `
})
export class AdminSidebarComponent {
  @Input() collapsed = false;
  @Output() toggleCollapse = new EventEmitter<void>();

  menuItems: MenuItem[] = [
    {
      title: 'Dashboard',
      icon: 'dashboard',
      route: '/back-office/dashboard'
    },
    {
      title: 'Products',
      icon: 'shopping',
      route: '/back-office/products',
      children: [
        {
          title: 'All Products',
          icon: 'unordered-list',
          route: '/back-office/products'
        },
        {
          title: 'Add New',
          icon: 'plus',
          route: '/back-office/products/new'
        },
        {
          title: 'Categories',
          icon: 'folder-open',
          route: '/back-office/categories'
        },
        {
          title: 'Inventory',
          icon: 'database',
          route: '/back-office/inventory'
        }
      ]
    },
    {
      title: 'Orders',
      icon: 'shopping-cart',
      route: '/back-office/orders',
      badge: 12,
      badgeColor: '#f5222d'
    },
    {
      title: 'Customers',
      icon: 'team',
      route: '/back-office/customers'
    },
    {
      title: 'Analytics',
      icon: 'line-chart',
      route: '/back-office/analytics'
    },
    {
      title: 'Marketing',
      icon: 'rocket',
      route: '/back-office/marketing'
    },
    {
      title: 'Settings',
      icon: 'setting',
      route: '/back-office/settings',
      children: [
        {
          title: 'General',
          icon: 'setting',
          route: '/back-office/settings/general'
        },
        {
          title: 'Payment',
          icon: 'credit-card',
          route: '/back-office/settings/payment'
        },
        {
          title: 'Shipping',
          icon: 'car',
          route: '/back-office/settings/shipping'
        },
        {
          title: 'Tax',
          icon: 'percentage',
          route: '/back-office/settings/tax'
        }
      ]
    }
  ];
}