import { Component, OnInit, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { PasosService } from '../../services/pasos.service';
import { AuthService } from '../../services/auth.service';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface PasoFormData {
  nombre: string;
  embedCode: string;
}

@Component({
  selector: 'app-paso-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatToolbarModule
  ],
  templateUrl: './paso-form.component.html',
  styleUrl: './paso-form.component.css'
})
export class PasoFormComponent implements OnInit {
  titulo: string = 'Nuevo Paso';
  pasoId: number | null = null;
  pasoData: PasoFormData = { nombre: '', embedCode: '' };
  isLoading = false;
  isAdmin = false;

  constructor(
    public dialogRef: MatDialogRef<PasoFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { titulo: string; pasoId: number },
    private pasosService: PasosService,
    private authService: AuthService
  ) {
    // Recibir datos del padre
    this.titulo = data?.titulo || 'Nuevo Paso';
    this.pasoId = data?.pasoId || null;
    this.isAdmin = this.authService.esAdmin();
  }

  ngOnInit(): void {
    // Si es edición, cargar datos existentes
    if (this.pasoId && this.isAdmin) {
      this.cargarPasoExistente();
    }
  }

  private cargarPasoExistente(): void {
    // Esto se haría mediante un servicio, por ahora simular
    // En una implementación real, llamaríamos: this.pasosService.getPasoById(this.pasoId!)
  }

  onSubmit(): void {
    if (!this.validarFormulario()) {
      return;
    }

    this.isLoading = true;

    if (this.pasoId) {
      // Modo edición
      this.actualizarPaso();
    } else {
      // Modo creación
      this.crearPaso();
    }
  }

  private crearPaso(): void {
    this.pasosService.crearPaso(this.pasoData, '').subscribe({
      next: (paso) => {
        this.isLoading = false;
        this.dialogRef.close(paso);
      },
      error: (error) => {
        console.error('Error al crear paso:', error);
        this.isLoading = false;
      }
    });
  }

  private actualizarPaso(): void {
    this.pasosService.actualizarPaso(this.pasoId!, this.pasoData, '').subscribe({
      next: (paso) => {
        this.isLoading = false;
        this.dialogRef.close(paso);
      },
      error: (error) => {
        console.error('Error al actualizar paso:', error);
        this.isLoading = false;
      }
    });
  }

  validarFormulario(): boolean {
    if (!this.pasoData.nombre.trim()) {
      alert('El nombre del paso es obligatorio');
      return false;
    }
    if (!this.pasoData.embedCode.trim()) {
      alert('El código embed es obligatorio');
      return false;
    }
    return true;
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}