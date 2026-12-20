import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { PasosService } from '../../services/pasos.service';
import { Paso } from '../../models/paso.model';
import { LightboxComponent } from '../lightbox/lightbox.component';

@Component({
  selector: 'app-paso-list',
  standalone: true,
  imports: [CommonModule, LightboxComponent],
  templateUrl: './paso-list.component.html',
  styleUrl: './paso-list.component.css'
})
export class PasoListComponent implements OnInit, OnDestroy {
  pasos: Paso[] = [];
  private subscription: Subscription;

  constructor(private pasosService: PasosService) {}

  ngOnInit(): void {
    this.cargarPasos();
  }

  cargarPasos(): void {
    this.subscription = this.pasosService.getPasos().subscribe({
      next: (pasos) => {
        this.pasos = pasos;
      },
      error: (error) => {
        console.error('Error al cargar pasos:', error);
      }
    });
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}