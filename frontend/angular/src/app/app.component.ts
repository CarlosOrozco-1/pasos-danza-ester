import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    MatToolbarModule,
    MatButtonModule,
    MatChipsModule,
    MatDividerModule
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  readonly paleta = [
    { nombre: 'Vino suave', color: '#A94F63' },
    { nombre: 'Ciruela', color: '#743343' },
    { nombre: 'Índigo', color: '#5B5A8C' },
    { nombre: 'Coral', color: '#E38E8E' },
    { nombre: 'Rosa suave', color: '#F0CBC4' },
    { nombre: 'Malva', color: '#BFA9B2' }
  ];

  constructor(public authService: AuthService, private router: Router) {}

  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
