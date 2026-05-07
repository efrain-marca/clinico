import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { Login } from './login/login';
import { Register } from './register/register';
import { DashboardComponent } from './dashboard/dashboard';
import { UsuariosComponent } from './usuarios/usuarios';
import { RegistroVacComponent } from './registro-vac/registro-vac';
import { MedicosComponentComponent } from './medicos/medicos';
import { EsquemaVacuComponent } from './esquema-vacu/esquema-vacu';
import { CitasComponent } from './citas/citas';
import { AlmacenComponent } from './almacen/almacen';
import { PacientesComponent } from './pacientes/pacientes';
import { AuthGuard } from './auth.guard';
import { AdminGuard, MedicoGuard, UserGuard } from './role-guards';

export const routes: Routes = [
    {
        path: '',
        component: HomeComponent,
    },
    {
        path: 'login',
        component: Login,
    },
    {
        path: 'register',
        component: Register,
    },
    {
        path: 'dashboard',
        component: DashboardComponent,
        canActivate: [AuthGuard]
    },
    {
        path: 'almacen',
        component: AlmacenComponent,
        canActivate: [MedicoGuard]
    },
    {
        path: 'citas',
        component: CitasComponent,
        canActivate: [UserGuard]
    },
    {
        path: 'esquema-vacu',
        component: EsquemaVacuComponent,
        canActivate: [UserGuard]
    },
    {
        path: 'pacientes',
        component: PacientesComponent,
        canActivate: [MedicoGuard]
    },
    {
        path: 'medicos',
        component: MedicosComponentComponent,
        canActivate: [MedicoGuard]
    },
    {
        path: 'registro-vac',
        component: RegistroVacComponent,
        canActivate: [MedicoGuard]
    },
    {
        path: 'usuarios',
        component: UsuariosComponent,
        canActivate: [AdminGuard]
    }
];
