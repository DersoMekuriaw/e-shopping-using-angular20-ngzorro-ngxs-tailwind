// src/app/core/services/api/auth.service.ts
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { User } from '../../models/user.model';

export interface LoginResponse {
  token: string;
  refreshToken: string;
  user: User;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private api = inject(ApiService);

  login(email: string, password: string): Observable<LoginResponse> {
    return this.api.post<LoginResponse>('/auth/login', { email, password });
  }

  register(userData: any): Observable<LoginResponse> {
    return this.api.post<LoginResponse>('/auth/register', userData);
  }

  logout(): Observable<void> {
    return this.api.post<void>('/auth/logout', {});
  }

  refreshToken(refreshToken: string): Observable<{ token: string; refreshToken: string }> {
    return this.api.post<{ token: string; refreshToken: string }>('/auth/refresh-token', { refreshToken });
  }

  forgotPassword(email: string): Observable<{ message: string }> {
    return this.api.post<{ message: string }>('/auth/forgot-password', { email });
  }

  resetPassword(token: string, newPassword: string): Observable<{ message: string }> {
    return this.api.post<{ message: string }>('/auth/reset-password', { token, newPassword });
  }

  updateProfile(userData: Partial<User>): Observable<User> {
    return this.api.put<User>('/auth/profile', userData);
  }
}