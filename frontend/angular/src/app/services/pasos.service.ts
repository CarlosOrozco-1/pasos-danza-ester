import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { environment } from '../../environments/environment';
import { Paso } from '../models/paso.model';
import { AuthService } from './auth.service';

export interface PasoInput {
  nombre: string;
  embedCode: string;
}

@Injectable({ providedIn: 'root' })
export class PasosService {
  private apiUrl = `${environment.apiUrl}/pasos`;

  constructor(private http: HttpClient, private authService: AuthService) {}

  getPasos(): Observable<Paso[]> {
    return this.http
      .get<{ success: boolean; data: Paso[] }>(this.apiUrl)
      .pipe(map(response => response.data || []));
  }

  getPasoById(id: number): Observable<Paso | null> {
    return this.http
      .get<{ success: boolean; data: Paso }>(`${this.apiUrl}/${id}`)
      .pipe(map(response => response.data || null));
  }

  crearPaso(paso: PasoInput): Observable<Paso> {
    return this.http
      .post<{ success: boolean; data: Paso }>(this.apiUrl, {
        ...paso,
        ...this.authService.credenciales()
      })
      .pipe(map(response => response.data));
  }

  actualizarPaso(id: number, paso: Partial<PasoInput>): Observable<Paso> {
    return this.http
      .put<{ success: boolean; data: Paso }>(`${this.apiUrl}/${id}`, {
        ...paso,
        ...this.authService.credenciales()
      })
      .pipe(map(response => response.data));
  }

  eliminarPaso(id: number): Observable<boolean> {
    return this.http
      .delete<{ success: boolean }>(`${this.apiUrl}/${id}`, {
        body: this.authService.credenciales()
      })
      .pipe(map(response => response.success));
  }
}
