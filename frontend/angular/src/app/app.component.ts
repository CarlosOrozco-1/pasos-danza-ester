import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from './services/auth.service';
import { PasosService } from './services/pasos.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'pasos-danza';
  isAdmin = false;
  userName = '';

  constructor(
    public authService: AuthService,
    private pasosService: PasosService,
    private router: Router
  ) {
    // Suscribirse a cambios de usuario
    this.authService.user$.subscribe(user => {
      if (user) {
        this.userName = user.nombre;
        this.isAdmin = user.role === 'admin';
      } else {
        this.userName = '';
        this.isAdmin = false;
      }
    });
  }

  // Método para verificar acceso
  puedeAccederAdmin(): boolean {
    return this.authService.esAdmin();
  }

  // Cerrar sesión
  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}