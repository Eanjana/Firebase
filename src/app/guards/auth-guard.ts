import { inject } from '@angular/core';
import { Auth } from '@angular/fire/auth';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {

  
  const auth = inject(Auth);  //firebase auth instance [ not AuthService ]


  //Angular Router for redirection
  const router = inject(Router);


  //if user is not logged-in
  if (!auth.currentUser) {
    router.navigateByUrl('/login');    //redirect to login page
    return false;
  }
  
  return true;   //if user is logged-in, allow access
};
