// src/app/core/interceptors/loading.interceptor.ts
import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor } from '@angular/common/http';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';
import { Store } from '@ngxs/store';
import { SetLoading } from '../../store/ui.state';

@Injectable()
export class LoadingInterceptor implements HttpInterceptor {
  private requests = 0;

  constructor(private store: Store) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    this.requests++;
    this.store.dispatch(new SetLoading(true));

    return next.handle(request).pipe(
      finalize(() => {
        this.requests--;
        if (this.requests === 0) {
          this.store.dispatch(new SetLoading(false));
        }
      })
    );
  }
}