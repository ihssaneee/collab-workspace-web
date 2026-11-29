import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { Home } from './features/home/home';
import { Shell } from './layout/shell/shell';

export const routes: Routes = [
  {
    path: 'login',
    component: Login,
  },
  {
    path: 'register',
    component: Register,
  },
  {
    path: '',
    component: Shell,
    children: [
      {
        path: 'home',
        component: Home,
      },
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      },
      {
        path: 'workspaces',
        loadChildren: () => import('./features/workspaces/workspaces.routes').then((m) => m.workspacesRoutes),
      }
    ],
  },
];
