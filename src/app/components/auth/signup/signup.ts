import { Component, signal, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-signup',
  imports: [FormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.scss',
})
export class Signup {

  email = signal('');
  password = signal('');
  role = signal<'admin' | 'user'>('user');

   private auth = inject(AuthService);
   private router = inject(Router);

   async signup() {
    try{
    await this.auth.signup(this.email(), this.password(), this.role());
    alert('Signup successful! Please login.');
    this.router.navigateByUrl('/login');
    } catch (error) {
      alert('Signup failed: ' + (error as Error).message);
    }
  }
}
