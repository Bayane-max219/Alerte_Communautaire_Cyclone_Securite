import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { AuthService } from '../services/auth.service';

export const roleGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const user = auth.currentUser();
  const allowedRoles = (route.data?.['roles'] as string[]) || [];

  if (!user) {
    return router.parseUrl('/login');
  }

  if (!allowedRoles.length || allowedRoles.includes(user.role)) {
    return true;
  }

  return router.parseUrl('/');
};
