import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Paso } from '../../models/paso.model';
import { AuthService } from '../../services/auth.service';
import { PasosService } from '../../services/pasos.service';

@Component({
  selector: 'app-paso-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './paso-list.component.html',
  styleUrls: ['./paso-list.component.css']
})
export class PasoListComponent implements OnInit {
  pasos: Paso[] = [];
  error = '';

  constructor(private pasosService: PasosService, public authService: AuthService) {}

  ngOnInit(): void {
    this.cargarPasos();
  }

  cargarPasos(): void {
    this.error = '';
    this.pasosService.getPasos().subscribe({
      next: pasos => (this.pasos = pasos),
      error: () => (this.error = 'No se pudieron cargar los pasos.')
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
