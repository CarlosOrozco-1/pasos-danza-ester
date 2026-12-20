import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { PasosService } from '../../services/pasos.service';
import { Paso } from '../../models/paso.model';

@Component({
  selector: 'app-lightbox',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lightbox.component.html',
  styleUrls: ['./lightbox.component.css']
})
export class LightboxComponent implements OnInit, OnDestroy {
  paso: Paso | null = null;
  videoId: string = '';
  private subscription: Subscription;

  constructor(
    private route: ActivatedRoute,
    private pasosService: PasosService
  ) {}

  ngOnInit(): void {
    const pasoId = Number(this.route.snapshot.paramMap.get('id'));
    this.cargarPaso(pasoId);
  }

  cargarPaso(id: number): void {
    this.subscription = this.pasosService.getPasoById(id).subscribe({
      next: (paso) => {
        this.paso = paso;
        if (paso && paso.embedCode) {
          this.extraerVideoId(paso.embedCode);
        }
      },
      error: (error) => {
        console.error('Error al cargar paso:', error);
      }
    });
  }

  private extraerVideoId(embedCode: string): void {
    // Extraer el video ID del código iframe de YouTube
    const match = embedCode.match(/embed\/([^\/?]+)/);
    if (match) {
      this.videoId = match[1];
    } else {
      // Intentar con el atributo data-video-id si existe
      this.videoId = embedCode.match /data-video-id="([^"]+)"/)?.[1] || '';
    }
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  cerrarLightbox(): void {
    // Este método será llamado desde el template
  }
}