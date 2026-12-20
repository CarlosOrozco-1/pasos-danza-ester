import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// Servicios
import { PasosService } from '../services/pasos.service';
import { AuthService } from '../services/auth.service';
import { AuthGuard } from '../guards/auth.guard';

// Componentes del core (solo si son específicos del core, no shared)
import { AdminLayoutComponent } from './admin-layout/admin-layout.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule
  ],
  providers: [
    PasosService,
    AuthService,
    AuthGuard
  ],
  exports: [
    AdminLayoutComponent
  ]
})
export class CoreModule { }