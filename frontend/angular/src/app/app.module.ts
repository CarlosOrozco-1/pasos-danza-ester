import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { Route, RouterModule } from '@angular/router';

// Importar componentes
import { AppComponent } from './app.component';
import { PasoListComponent } from './pages/paso-list/paso-list.component';
import { PasoFormComponent } from './pages/paso-form/paso-form.component';
import { LightboxComponent } from './pages/lightbox/lightbox.component';
import { LoginComponent } from './auth/login/login.component';
import { AuthGuard } from './core/guards/auth.guard';
import { SharedModule } from './shared/shared.module';
import { CoreModule } from './core/core.module';

const routes: Route[] = [
  // Ruta pública: Lista de pasos (todos pueden ver)
  {
    path: '',
    component: PasoListComponent,
    pathMatch: 'full'
  },

  // Ruta pública: Lightbox de video (todos pueden ver)
  {
    path: 'video/:id',
    component: LightboxComponent,
    pathMatch: 'full'
  },

  // Ruta protegida: Formulario admin (solo admin)
  {
    path: 'admin',
    canActivate: [AuthGuard],
    children: [
      // Formulario para agregar nuevo paso
      {
        path: 'nuevo',
        component: PasoFormComponent,
        data: { titulo: 'Agregar Nuevo Paso' }
      },
      // Formulario para editar paso existente
      {
        path: 'editar/:id',
        component: PasoFormComponent,
        data: { titulo: 'Editar Paso', pasoId: null }
      }
    ]
  },

  // Ruta de login (pública)
  {
    path: 'login',
    component: LoginComponent
  },

  // Ruta comodín: Redirigir a login o home
  {
    path: '**',
    redirectTo: ''
  }
];

@NgModule({
  declarations: [
    AppComponent,
    PasoListComponent,
    PasoFormComponent,
    LightboxComponent,
    LoginComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    ReactiveFormsModule,
    RouterModule.forRoot(routes),
    SharedModule,
    CoreModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }