import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RouterLink } from '@angular/router';

import { Paso } from '../../models/paso.model';
import { AuthService } from '../../services/auth.service';
import { PasosService } from '../../services/pasos.service';

@Component({
  selector: 'app-paso-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatButtonModule,
    MatCardModule,
    MatChipsModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './paso-list.component.html',
  styleUrls: ['./paso-list.component.css']
})
export class PasoListComponent implements OnInit {
  pasos: Paso[] = [];
  error = '';
  cargando = true;

  constructor(private pasosService: PasosService, public authService: AuthService) {}

  ngOnInit(): void {
    this.cargarPasos();
  }

  cargarPasos(): void {
    this.error = '';
    this.cargando = true;
    this.pasosService.getPasos().subscribe({
      next: pasos => {
        this.pasos = pasos;
        this.cargando = false;
      },
      error: () => {
        this.error = 'No se pudieron cargar los pasos.';
        this.cargando = false;
      }
    });
  }

  eliminar(paso: Paso): void {
    if (!confirm(`¿Eliminar el paso "${paso.nombre}"?`)) {
      return;
    }

    this.pasosService.eliminarPaso(paso.id).subscribe({
      next: () => this.cargarPasos(),
      error: () => (this.error = 'No se pudo eliminar el paso.')
    });
  }
}
