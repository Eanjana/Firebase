import { Injectable, inject, signal } from '@angular/core';
import {
  Auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from '@angular/fire/auth';
import { Firestore, doc, setDoc, getDoc } from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private auth = inject(Auth);
  private firestore = inject(Firestore);

  //holds logged-in user role
  userRole = signal<'admin' | 'user' | null>(null);

  async signup(email: string, password: string, role: 'admin' | 'user') {
    try {
      const cred = await createUserWithEmailAndPassword(this.auth, email, password);

      //store user role in firestore
      await setDoc(doc(this.firestore, 'users', cred.user.uid), {
        email,
        role,
      });
    } catch (error) {
      console.error('Signup error:', error);
      throw error;
    }
  }

  async login(email: string, password: string): Promise<'admin' | 'user' | null> {
    const cred = await signInWithEmailAndPassword(this.auth, email, password);

    // Fetch role from Firestore
    const snapshot = await getDoc(doc(this.firestore, 'users', cred.user.uid));

    const role = snapshot.data()?.['role'];
    this.userRole.set(role);

    return role; // Function returns the user role
  }

  logout() {
    this.userRole.set(null);
    return signOut(this.auth);
  }
}
