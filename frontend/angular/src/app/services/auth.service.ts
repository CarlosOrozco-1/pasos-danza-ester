import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map, tap } from 'rxjs';

import { environment } from '../../environments/environment';

export interface Usuario {
  id: number;
  nombre: string;
  role: 'admin' | 'publico';
  isLoggedIn: boolean;
}

export interface Credenciales {
  usuario: string;
  contrasena: string;
}

const USER_KEY = 'pasos_danza_user';
const CRED_KEY = 'pasos_danza_cred';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private userSubject = new BehaviorSubject<Usuario | null>(null);
  public user$ = this.userSubject.asObservable();

  private apiUrl = `${environment.apiUrl}/auth`;

  constructor(private http: HttpClient) {
    try {
      const stored = localStorage.getItem(USER_KEY);
      if (stored) {
        this.userSubject.next(JSON.parse(stored) as Usuario);
      }
    } catch (error) {
      console.error('No se pudo leer la sesión guardada:', error);
      localStorage.removeItem(USER_KEY);
    }
  }

  getUsuarioActual(): Usuario | null {
    return this.userSubject.value;
  }

  esAdmin(): boolean {
    return this.userSubject.value?.role === 'admin';
  }

  credenciales(): Credenciales {
    try {
      const stored = localStorage.getItem(CRED_KEY);
      if (stored) {
        return JSON.parse(stored) as Credenciales;
      }
    } catch (error) {
      console.error('No se pudieron leer las credenciales:', error);
    }
    return { usuario: '', contrasena: '' };
  }

  login(usuario: string, contrasena: string): Observable<boolean> {
    return this.http
      .post<{ success: boolean; usuario: Usuario }>(`${this.apiUrl}/login`, {
        usuario,
        contrasena
      })
      .pipe(
        tap(response => {
          if (response.success && response.usuario) {
            const user: Usuario = {
              id: response.usuario.id,
              nombre: response.usuario.nombre,
              role: 'admin',
              isLoggedIn: true
            };
            this.userSubject.next(user);
            localStorage.setItem(USER_KEY, JSON.stringify(user));
            localStorage.setItem(CRED_KEY, JSON.stringify({ usuario, contrasena }));
          }
        }),
        map(response => response.success)
      );
  }

  logout(): void {
    this.http.post(`${this.apiUrl}/logout`, {}).subscribe();
    this.userSubject.next(null);
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(CRED_KEY);
  }
}
