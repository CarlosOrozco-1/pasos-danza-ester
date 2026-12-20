import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private authService: AuthService, private router: Router) {}

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean> {
    return this.authService.esAdmin().pipe(
      take(1),
      map(esAdmin => {
        if (esAdmin) {
          return true; // Permitir acceso
        } else {
          // Redirigir a login
          this.router.navigate(['/login']);
          return false;
        }
      })
    );
  }
}