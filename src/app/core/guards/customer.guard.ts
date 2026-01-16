// src/app/core/guards/customer.guard.ts
import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { map } from 'rxjs';
import { AuthStore } from '../services/state/auth.store';

export const customerGuard: CanActivateFn = () => {
  const authStore = inject(AuthStore);
  const router = inject(Router);

  return authStore.user$.pipe(
    map(user => {
      const isCustomer = user?.role === 'CUSTOMER';
      if (!isCustomer) {
        return router.createUrlTree(['/back-office']);
      }
      return true;
    })
  );
};