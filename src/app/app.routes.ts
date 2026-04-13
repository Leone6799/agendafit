import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login';
import { CadastroComponent } from './pages/cadastro/cadastro';
import { AgendaComponent } from './pages/agenda/agenda';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'cadastro', component: CadastroComponent },
  { path: 'agenda', component: AgendaComponent },
  { path: '**', redirectTo: '' }
];