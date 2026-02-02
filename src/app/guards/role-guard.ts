import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth';

export const roleGuard = ( role: 'admin' | 'user' ): CanActivateFn => {
  return () => {
    const authService = inject(AuthService);
    const router = inject(Router);

    // If user role does not match required role
    if (authService.userRole() !== role) {
      router.navigateByUrl('/login');
      return false;
    }
    // If user role matches, allow access
  return true;
  };
};
