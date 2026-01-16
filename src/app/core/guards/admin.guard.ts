// src/app/core/guards/admin.guard.ts
import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { map } from 'rxjs';
import { AuthStore } from '../services/state/auth.store';

export const adminGuard: CanActivateFn = () => {
  const authStore = inject(AuthStore);
  const router = inject(Router);

  return authStore.user$.pipe(
    map(user => {
      const isAdmin = user?.role === 'ADMIN';
      if (!isAdmin) {
        return router.createUrlTree(['/portal']);
      }
      return true;
    })
  );
};