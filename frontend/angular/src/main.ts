import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { provideHttpClient } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { environment as env } from '../environments/environment';

// Firebase configuration (mantenido para compatibilidad)
const firebaseConfig = {
  apiKey: "AIzaSyByRoG4psaUVevkvVl_CjdXuMW_-7QqI44",
  authDomain: "pasos-de-danza.firebaseapp.com",
  projectId: "pasos-de-danza",
  databaseURL: "https://pasos-de-danza.firebaseio.com",
  storageBucket: "pasos-de-danza.firebasestorage.app",
  messagingSenderId: "170542507869",
  appId: "1:170542507869:web:aff3c90981b3660b212ab4"
};

// Inicializar Firebase (solo si está configurado)
let firebaseApp;
try {
  firebaseApp = initializeApp(firebaseConfig);
} catch (error) {
  console.warn('Firebase no configurado correctamente, continuando sin Firebase');
}

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    provideFirebaseApp(() => firebaseApp)
  ]
}).then(() => console.log('🚀 Aplicación Angular bootstrapada'))
  .catch(err => console.error('❌ Error al bootstrapa la aplicación:', err));