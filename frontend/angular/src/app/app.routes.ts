import { Routes } from '@angular/router';

import { LoginComponent } from './auth/login/login.component';
import { LightboxComponent } from './pages/lightbox/lightbox.component';
import { PasoFormComponent } from './pages/paso-form/paso-form.component';
import { PasoListComponent } from './pages/paso-list/paso-list.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: PasoListComponent, pathMatch: 'full' },
  { path: 'video/:id', component: LightboxComponent },
  { path: 'login', component: LoginComponent },
  { path: 'admin/nuevo', component: PasoFormComponent, canActivate: [authGuard] },
  { path: 'admin/editar/:id', component: PasoFormComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '' }
];
