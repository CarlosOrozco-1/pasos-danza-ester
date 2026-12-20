import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';

export interface Paso {
  id: number;
  nombre: string;
  embedCode: string;
  fecha: string;
  fechaActualizacion: string;
}

@Injectable({
  providedIn: 'root'
})
export class PasosService {

  private apiUrl = `${environment.apiUrl}/pasos`;

  constructor(private http: HttpClient) { }

  // Obtener todos los pasos
  getPasos(): Observable<Paso[]> {
    return this.http.get<{ success: boolean; data: Paso[] }>(this.apiUrl)
      .pipe(
        map(response => response.data),
        catchError(error => {
          console.error('Error al obtener pasos:', error);
          return of([]);
        })
      );
  }

  // Obtener un paso por ID
  getPasoById(id: number): Observable<Paso | undefined> {
    return this.http.get<{ success: boolean; data: Paso }>(`${this.apiUrl}/${id}`)
      .pipe(
        map(response => response.data),
        catchError(error => {
          console.error(`Error al obtener paso ${id}:`, error);
          return of(undefined);
        })
      );
  }

  // Crear un nuevo paso (requiere auth)
  crearPaso(paso: { nombre: string; embedCode: string }, token: string): Observable<Paso> {
    return this.http.post<{ success: boolean; data: Paso }>(this.apiUrl, paso, {
      headers: { Authorization: `Bearer ${token}` }
    }).pipe(
      map(response => response.data),
      catchError(error => {
        console.error('Error al crear paso:', error);
        throw error;
      })
    );
  }

  // Actualizar un paso existente (requiere auth)
  actualizarPaso(id: number, paso: { nombre?: string; embedCode?: string }, token: string): Observable<Paso> {
    return this.http.put<{ success: boolean; data: Paso }>(`${this.apiUrl}/${id}`, paso, {
      headers: { Authorization: `Bearer ${token}` }
    }).pipe(
      map(response => response.data),
      catchError(error => {
        console.error(`Error al actualizar paso ${id}:`, error);
        throw error;
      })
    );
  }

  // Eliminar un paso (requiere auth)
  eliminarPaso(id: number, token: string): Observable<boolean> {
    return this.http.delete<{ success: boolean; message: string }>(`${this.apiUrl}/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    }).pipe(
      map(response => response.success),
      catchError(error => {
        console.error(`Error al eliminar paso ${id}:`, error);
        return of(false);
      })
    );
  }
}