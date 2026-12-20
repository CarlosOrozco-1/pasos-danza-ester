import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

export interface VideoModalData {
  nombre: string;
  embedCode: string;
}

@Component({
  selector: 'app-video-modal',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule],
  templateUrl: './video-modal.component.html',
  styleUrls: ['./video-modal.component.css']
})
export class VideoModalComponent {
  videoUrl: SafeResourceUrl | null = null;
  error = '';

  constructor(
    private sanitizer: DomSanitizer,
    private dialogRef: MatDialogRef<VideoModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: VideoModalData
  ) {
    const url = this.extraerUrl(data.embedCode);
    if (url) {
      this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
    } else {
      this.error = 'El paso no tiene un video válido.';
    }
  }

  private extraerUrl(embedCode: string): string {
    const src = embedCode.match(/src=["']([^"']+)["']/i);
    if (src) {
      return this.agregarParametros(src[1]);
    }
    if (/^https?:\/\//i.test(embedCode.trim())) {
      return this.agregarParametros(embedCode.trim());
    }
    return '';
  }

  private agregarParametros(url: string): string {
    const separador = url.includes('?') ? '&' : '?';
    // autoplay=1 + mute=1: reproducción inmediata también en celular;
    // loop=1 con playlist: reproducción continua; controls=1 permite pausar/activar sonido.
    return `${url}${separador}autoplay=1&mute=1&loop=1&playsinline=1&controls=1&rel=0&playlist=${
      url.match(/embed\/([^?/]+)/)?.[1] ?? ''
    }`;
  }

  cerrar(): void {
    this.dialogRef.close();
  }
}
