import { Routes } from '@angular/router';

import { LoginComponent } from './auth/login/login.component';
import { PasoFormComponent } from './pages/paso-form/paso-form.component';
import { PasoListComponent } from './pages/paso-list/paso-list.component';
import { WelcomeComponent } from './pages/welcome/welcome.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: WelcomeComponent, pathMatch: 'full' },
  { path: 'pasos', component: PasoListComponent },
  { path: 'login', component: LoginComponent },
  { path: 'admin/nuevo', component: PasoFormComponent, canActivate: [authGuard] },
  { path: 'admin/editar/:id', component: PasoFormComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '' }
];
