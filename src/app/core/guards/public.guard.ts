// src/app/core/guards/public.guard.ts
import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { map } from 'rxjs';
import { AuthStore } from '../services/state/auth.store';

export const publicGuard: CanActivateFn = () => {
  const authStore = inject(AuthStore);
  const router = inject(Router);

  return authStore.isAuthenticated$.pipe(
    map(isAuthenticated => {
      if (isAuthenticated) {
        return router.createUrlTree(['/portal']);
      }
      return true;
    })
  );
};