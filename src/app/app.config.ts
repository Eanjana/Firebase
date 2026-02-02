import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';

//firebase
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideAuth, getAuth } from '@angular/fire/auth';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),

    //firebase initialization
    provideFirebaseApp(() =>
      initializeApp({
        apiKey: 'AIzaSyDzP0elwPApNY7pMr5ZUfFfRETeEnZKwCk',
        authDomain: 'angular-demo-8a17e.firebaseapp.com',
        projectId: 'angular-demo-8a17e',
        storageBucket: 'angular-demo-8a17e.firebasestorage.app',
        messagingSenderId: '158517592883',
        appId: '1:158517592883:web:2d1d172f71d273d0f17446',
      }),
    ),

    //Auth
    provideAuth(() => getAuth()),

    //Firestore
    provideFirestore(() => getFirestore()),
  ],
};
