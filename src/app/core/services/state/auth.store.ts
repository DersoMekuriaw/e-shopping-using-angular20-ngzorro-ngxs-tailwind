// src/app/core/services/state/auth.store.ts
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { signal, computed, effect } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { tap, catchError, of } from 'rxjs';
import { AuthService } from '../api/auth.service';
import { User } from '../../models/user.model';

interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isLoading: boolean;
  error: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class AuthStore {
  private authService = inject(AuthService);
  private router = inject(Router);

  // State
  private state = signal<AuthState>({
    user: this.getStoredUser(),
    token: localStorage.getItem('token'),
    refreshToken: localStorage.getItem('refreshToken'),
    isLoading: false,
    error: null
  });

  // Selectors
  user = computed(() => this.state().user);
  token = computed(() => this.state().token);
  refreshToken = computed(() => this.state().refreshToken);
  isLoading = computed(() => this.state().isLoading);
  error = computed(() => this.state().error);
  isAuthenticated = computed(() => !!this.state().token);
  
  // RxJS observables for template binding
  user$ = toObservable(this.user);
  isAuthenticated$ = toObservable(this.isAuthenticated);

  constructor() {
    // Auto-save to localStorage when state changes
    effect(() => {
      const token = this.token();
      const refreshToken = this.refreshToken();
      const user = this.user();

      if (token) {
        localStorage.setItem('token', token);
      } else {
        localStorage.removeItem('token');
      }

      if (refreshToken) {
        localStorage.setItem('refreshToken', refreshToken);
      } else {
        localStorage.removeItem('refreshToken');
      }

      if (user) {
        localStorage.setItem('user', JSON.stringify(user));
      } else {
        localStorage.removeItem('user');
      }
    });
  }

  // Actions
  login(email: string, password: string) {
    this.state.update(state => ({ ...state, isLoading: true, error: null }));
    
    return this.authService.login(email, password).pipe(
      tap(response => {
        this.state.update(state => ({
          ...state,
          user: response.user,
          token: response.token,
          refreshToken: response.refreshToken,
          isLoading: false
        }));
      }),
      catchError(error => {
        this.state.update(state => ({
          ...state,
          error: error.error?.message || 'Login failed',
          isLoading: false
        }));
        return of(null);
      })
    );
  }

  logout() {
    this.state.set({
      user: null,
      token: null,
      refreshToken: null,
      isLoading: false,
      error: null
    });
    
    localStorage.clear();
    this.router.navigate(['/auth/login']);
  }

  register(userData: any) {
    this.state.update(state => ({ ...state, isLoading: true, error: null }));
    
    return this.authService.register(userData).pipe(
      tap(response => {
        this.state.update(state => ({
          ...state,
          user: response.user,
          token: response.token,
          refreshToken: response.refreshToken,
          isLoading: false
        }));
      }),
      catchError(error => {
        this.state.update(state => ({
          ...state,
          error: error.error?.message || 'Registration failed',
          isLoading: false
        }));
        return of(null);
      })
    );
  }

  refreshAccessToken() {
    const refreshToken = this.refreshToken();
    if (!refreshToken) {
      this.logout();
      return of(null);
    }

    return this.authService.refreshToken(refreshToken).pipe(
      tap(response => {
        this.state.update(state => ({
          ...state,
          token: response.token,
          refreshToken: response.refreshToken
        }));
      }),
      catchError(() => {
        this.logout();
        return of(null);
      })
    );
  }

  updateProfile(userData: Partial<User>) {
    return this.authService.updateProfile(userData).pipe(
      tap(user => {
        this.state.update(state => ({
          ...state,
          user: { ...state.user!, ...user }
        }));
      })
    );
  }

  private getStoredUser(): User | null {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }
}