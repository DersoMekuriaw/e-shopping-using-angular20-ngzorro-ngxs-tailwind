// src/app/core/config/app.routes.ts
import { Routes } from '@angular/router';
import { authGuard, adminGuard, customerGuard, publicGuard } from '../guards/guards';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'portal',
    pathMatch: 'full'
  },
  {
    path: 'auth',
    loadComponent: () => import('../../auth/layout/auth-layout/auth-layout.component').then(m => m.AuthLayoutComponent),
    canActivate: [publicGuard],
    children: [
      {
        path: 'login',
        loadComponent: () => import('../../auth/pages/login/login.component').then(m => m.LoginComponent)
      },
      {
        path: 'register',
        loadComponent: () => import('../../auth/pages/register/register.component').then(m => m.RegisterComponent)
      },
      {
        path: 'forgot-password',
        loadComponent: () => import('../../auth/pages/forgot-password/forgot-password.component').then(m => m.ForgotPasswordComponent)
      },
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: 'portal',
    loadComponent: () => import('../../portal/layout/portal-layout/portal-layout.component').then(m => m.PortalLayoutComponent),
    canActivate: [authGuard],
    children: [
      {
        path: '',
        loadComponent: () => import('../../portal/pages/home/home.component').then(m => m.HomeComponent)
      },
      {
        path: 'products',
        loadComponent: () => import('../../portal/pages/products/products.component').then(m => m.ProductsComponent)
      },
      {
        path: 'products/:id',
        loadComponent: () => import('../../portal/pages/product-details/product-details.component').then(m => m.ProductDetailsComponent)
      },
      {
        path: 'cart',
        loadComponent: () => import('../../portal/pages/cart/cart.component').then(m => m.CartComponent)
      },
      {
        path: 'checkout',
        loadComponent: () => import('../../portal/pages/checkout/checkout.component').then(m => m.CheckoutComponent)
      },
      {
        path: 'orders',
        loadComponent: () => import('../../portal/pages/orders/orders.component').then(m => m.OrdersComponent)
      },
      {
        path: 'profile',
        loadComponent: () => import('../../portal/pages/profile/profile.component').then(m => m.ProfileComponent)
      },
      {
        path: 'wishlist',
        loadComponent: () => import('../../portal/pages/wishlist/wishlist.component').then(m => m.WishlistComponent)
      }
    ]
  },
  {
    path: 'back-office',
    loadComponent: () => import('../../back-office/layout/admin-layout/admin-layout.component').then(m => m.AdminLayoutComponent),
    canActivate: [authGuard, adminGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('../../back-office/pages/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'products',
        loadComponent: () => import('../../back-office/pages/products-management/products-management.component').then(m => m.ProductsManagementComponent)
      },
      {
        path: 'categories',
        loadComponent: () => import('../../back-office/pages/categories-management/categories-management.component').then(m => m.CategoriesManagementComponent)
      },
      {
        path: 'orders',
        loadComponent: () => import('../../back-office/pages/orders-management/orders-management.component').then(m => m.OrdersManagementComponent)
      },
      {
        path: 'customers',
        loadComponent: () => import('../../back-office/pages/customers-management/customers-management.component').then(m => m.CustomersManagementComponent)
      },
      {
        path: 'analytics',
        loadComponent: () => import('../../back-office/pages/analytics/analytics.component').then(m => m.AnalyticsComponent)
      },
      {
        path: 'settings',
        loadComponent: () => import('../../back-office/pages/settings/settings.component').then(m => m.SettingsComponent)
      },
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'portal'
  }
];