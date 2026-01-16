import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from '../services/api/auth.service';
import { API_BASE } from '../../config/api.config';

@Injectable()
export class ApiInterceptor implements HttpInterceptor {
  constructor(private auth: AuthService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    let url = req.url;
    if (!/^https?:\/\//i.test(url)) {
      const base = API_BASE.replace(/\/$/, '');
      url = base + (url.startsWith('/') ? url : '/' + url);
    }

    let headers = req.headers;
    const token = this.auth.getToken();
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    const cloned = req.clone({ url, headers });
    return next.handle(cloned);
  }
}
