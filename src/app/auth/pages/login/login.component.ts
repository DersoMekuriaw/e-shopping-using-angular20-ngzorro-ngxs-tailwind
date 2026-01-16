// src/app/auth/pages/login/login.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzMessageService } from 'ng-zorro-antd/message';
import { AuthStore } from '../../../core/services/state/auth.store';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    NzFormModule,
    NzInputModule,
    NzButtonModule,
    NzCheckboxModule
  ],
  template: `
    <div class="text-center mb-8">
      <h2 class="text-2xl font-bold text-gray-900">Welcome back</h2>
      <p class="text-gray-600 mt-2">Sign in to your account to continue</p>
    </div>

    <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-6">
      <!-- Email -->
      <nz-form-item>
        <nz-form-label [nzRequired]="true">Email Address</nz-form-label>
        <nz-form-control [nzErrorTip]="emailErrorTpl">
          <input 
            nz-input 
            formControlName="email" 
            placeholder="you@example.com"
            type="email"
            class="w-full"
          />
          <ng-template #emailErrorTpl let-control>
            <ng-container *ngIf="control.hasError('required')">
              Email is required
            </ng-container>
            <ng-container *ngIf="control.hasError('email')">
              Please enter a valid email
            </ng-container>
          </ng-template>
        </nz-form-control>
      </nz-form-item>

      <!-- Password -->
      <nz-form-item>
        <nz-form-label [nzRequired]="true">Password</nz-form-label>
        <nz-form-control [nzErrorTip]="passwordErrorTpl">
          <input 
            nz-input 
            formControlName="password" 
            placeholder="Enter your password"
            type="password"
            class="w-full"
          />
          <ng-template #passwordErrorTpl let-control>
            <ng-container *ngIf="control.hasError('required')">
              Password is required
            </ng-container>
          </ng-template>
        </nz-form-control>
      </nz-form-item>

      <!-- Remember & Forgot -->
      <div class="flex items-center justify-between">
        <label nz-checkbox formControlName="remember">
          Remember me
        </label>
        <a 
          routerLink="/auth/forgot-password" 
          class="text-sm text-primary-600 hover:underline"
        >
          Forgot password?
        </a>
      </div>

      <!-- Submit Button -->
      <button
        nz-button
        nzType="primary"
        nzBlock
        nzSize="large"
        [disabled]="loginForm.invalid || isLoading"
        [nzLoading]="isLoading"
        type="submit"
      >
        Sign In
      </button>

      <!-- Divider -->
      <div class="relative">
        <div class="absolute inset-0 flex items-center">
          <div class="w-full border-t border-gray-300"></div>
        </div>
        <div class="relative flex justify-center text-sm">
          <span class="px-2 bg-white text-gray-500">Or continue with</span>
        </div>
      </div>

      <!-- Social Login -->
      <div class="grid grid-cols-2 gap-3">
        <button
          nz-button
          nzSize="large"
          class="flex items-center justify-center border border-gray-300 hover:border-gray-400"
          type="button"
        >
          <svg class="w-5 h-5 mr-2" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Google
        </button>
        <button
          nz-button
          nzSize="large"
          class="flex items-center justify-center border border-gray-300 hover:border-gray-400"
          type="button"
        >
          <svg class="w-5 h-5 mr-2" fill="#1877F2" viewBox="0 0 24 24">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
          </svg>
          Facebook
        </button>
      </div>

      <!-- Sign Up Link -->
      <div class="text-center">
        <p class="text-gray-600">
          Don't have an account?
          <a 
            routerLink="/auth/register" 
            class="text-primary-600 hover:underline font-medium"
          >
            Sign up
          </a>
        </p>
      </div>
    </form>
  `
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  isLoading = false;
  returnUrl = '/portal';

  constructor(
    private fb: FormBuilder,
    private authStore: AuthStore,
    private router: Router,
    private route: ActivatedRoute,
    private message: NzMessageService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
      remember: [true]
    });
  }

  ngOnInit(): void {
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/portal';
    
    // Auto-redirect if already logged in
    this.authStore.isAuthenticated$.subscribe(isAuthenticated => {
      if (isAuthenticated) {
        this.router.navigate([this.returnUrl]);
      }
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.isLoading = true;
      const { email, password } = this.loginForm.value;
      
      this.authStore.login(email, password).subscribe({
        next: (response) => {
          if (response) {
            this.message.success('Login successful!');
            this.router.navigate([this.returnUrl]);
          }
          this.isLoading = false;
        },
        error: () => {
          this.isLoading = false;
        }
      });
    } else {
      Object.values(this.loginForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }
}