import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

export const authguardGuard: CanActivateFn = (route, state) => {

  const authService = inject(AuthService);
  if (authService.isAuthenticated()) {
    return true;
  } else {
    return inject(Router).createUrlTree(['/login']);
  }
};
