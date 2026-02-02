import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  email = signal('');
  password = signal('');

  private auth = inject(AuthService);
  private router = inject(Router);

  async login() {
    console.log('LOGIN CLICKED');

    // Login using AuthService

    const role = await this.auth.login(this.email(), this.password());

    console.log('ROLE FROM LOGIN:', role);

    // Redirect based on role
    if (role === 'admin') {
      console.log('NAVIGATING TO ADMIN DASHBOARD');
      this.router.navigateByUrl('/admin');
    } else if (role === 'user') {
      this.router.navigateByUrl('/user');
    } else {
      alert('Role not found. Check Firestore user document.');
    }
  }
}
