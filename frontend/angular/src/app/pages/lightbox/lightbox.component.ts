import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { Paso } from '../../models/paso.model';
import { PasosService } from '../../services/pasos.service';

@Component({
  selector: 'app-lightbox',
  standalone: true,
  imports: [CommonModule, RouterLink, MatButtonModule, MatCardModule, MatProgressSpinnerModule],
  templateUrl: './lightbox.component.html',
  styleUrls: ['./lightbox.component.css']
})
export class LightboxComponent implements OnInit {
  paso: Paso | null = null;
  videoUrl: SafeResourceUrl | null = null;
  error = '';
  cargando = true;

  constructor(
    private route: ActivatedRoute,
    private pasosService: PasosService,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      this.error = 'Paso no válido.';
      this.cargando = false;
      return;
    }

    this.pasosService.getPasoById(id).subscribe({
      next: paso => {
        this.cargando = false;
        this.paso = paso;
        if (paso) {
          const url = this.extraerUrl(paso.embedCode);
          this.videoUrl = url ? this.sanitizer.bypassSecurityTrustResourceUrl(url) : null;
          if (!url) {
            this.error = 'El paso no tiene un video válido.';
          }
        }
      },
      error: () => {
        this.cargando = false;
        this.error = 'No se pudo cargar el video.';
      }
    });
  }

  private extraerUrl(embedCode: string): string {
    const src = embedCode.match(/src=["']([^"']+)["']/i);
    if (src) {
      return src[1];
    }
    if (/^https?:\/\//i.test(embedCode.trim())) {
      return embedCode.trim();
    }
    return '';
  }
}
