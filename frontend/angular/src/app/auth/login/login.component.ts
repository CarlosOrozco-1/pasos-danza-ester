import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  usuario = '';
  contrasena = '';
  error = '';
  cargando = false;

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit(): void {
    this.error = '';

    if (!this.usuario || !this.contrasena) {
      this.error = 'Completa usuario y contraseña.';
      return;
    }

    this.cargando = true;
    this.authService.login(this.usuario, this.contrasena).subscribe({
      next: success => {
        this.cargando = false;
        if (success) {
          this.router.navigate(['/pasos']);
        } else {
          this.error = 'Credenciales incorrectas.';
        }
      },
      error: () => {
        this.cargando = false;
        this.error = 'No se pudo conectar con el servidor.';
      }
    });
  }
}
