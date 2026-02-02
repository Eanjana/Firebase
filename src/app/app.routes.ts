import { Routes } from '@angular/router';
import { Login } from './components/auth/login/login';
import { Signup } from './components/auth/signup/signup';
import { AdminDashboard } from './components/dashboard/admin-dashboard/admin-dashboard';
import { authGuard } from './guards/auth-guard';
import { roleGuard } from './guards/role-guard';
import { UserDashboard } from './components/dashboard/user-dashboard/user-dashboard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'signup', component: Signup },
  

  {
    path: 'admin',
    component: AdminDashboard,
    canActivate: [authGuard, roleGuard('admin')],
  },

  {
    path: 'user',
    component: UserDashboard,
    canActivate: [authGuard, roleGuard('user')],
  },

  { path: '**', redirectTo: 'login' },
];
