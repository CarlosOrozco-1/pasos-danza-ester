import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ActivatedRoute, Router } from '@angular/router';

import { PasosService } from '../../services/pasos.service';

@Component({
  selector: 'app-paso-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './paso-form.component.html',
  styleUrls: ['./paso-form.component.css']
})
export class PasoFormComponent implements OnInit {
  pasoId: number | null = null;
  nombre = '';
  embedCode = '';
  error = '';
  guardando = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private pasosService: PasosService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.pasoId = id;
      this.pasosService.getPasoById(id).subscribe({
        next: paso => {
          if (paso) {
            this.nombre = paso.nombre;
            this.embedCode = paso.embedCode;
          }
        },
        error: () => (this.error = 'No se pudo cargar el paso.')
      });
    }
  }

  guardar(): void {
    this.error = '';

    if (!this.nombre.trim() || !this.embedCode.trim()) {
      this.error = 'Nombre y código embed son obligatorios.';
      return;
    }

    this.guardando = true;
    const datos = { nombre: this.nombre.trim(), embedCode: this.embedCode.trim() };
    const peticion = this.pasoId
      ? this.pasosService.actualizarPaso(this.pasoId, datos)
      : this.pasosService.crearPaso(datos);

    peticion.subscribe({
      next: () => this.router.navigate(['/pasos']),
      error: () => {
        this.guardando = false;
        this.error = 'No se pudo guardar el paso. Revisa las credenciales de administrador.';
      }
    });
  }

  cancelar(): void {
    this.router.navigate(['/pasos']);
  }
}
