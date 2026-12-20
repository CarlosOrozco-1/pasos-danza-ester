import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { behaviorSubject } from 'rxjs';

export interface User {
  id: number;
  nombre: string;
  role: 'admin' | 'publico';
  isLoggedIn: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private userSubject = new behaviorSubject<User | null>(null);
  public user$ = this.userSubject.asObservable();

  private apiUrl = `${environment.apiUrl}/auth`;

  constructor(private http: HttpClient) {
    // Verificar si hay sesión activa en localStorage al iniciar
    const storedUser = localStorage.getItem('pasos_danza_user');
    if (storedUser) {
      this.userSubject.next(JSON.parse(storedUser));
    }
  }

  // Obtener usuario actual
  getUsuarioActual(): User | null {
    return this.userSubject.value;
  }

  // Verificar si es admin
  esAdmin(): boolean {
    const usuario = this.userSubject.value;
    return usuario?.role === 'admin';
  }

  // Login de administrador
  login(usuario: string, contrasena: string): Observable<boolean> {
    return this.http.post<{ success: boolean; token: string; usuario: User }>(
      `${this.apiUrl}/login`,
      { usuario, contrasena }
    ).pipe(
      tap(response => {
        if (response.success && response.token) {
          // Guardar usuario y token en localStorage para persistencia
          const userData = {
            id: response.usuario.id,
            nombre: response.usuario.nombre,
            role: response.usuario.role,
            isLoggedIn: true
          };
          this.userSubject.next(userData);
          localStorage.setItem('pasos_danza_user', JSON.stringify(userData));
        }
      }),
      map(response => response.success || false)
    );
  }

  // Cerrar sesión
  logout(): void {
    this.userSubject.next(null);
    localStorage.removeItem('pasos_danza_user');
  }
}