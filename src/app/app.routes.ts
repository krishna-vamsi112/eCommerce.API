import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'core-feature',
    loadChildren: () => import('./core-feature/core-feature.routes').then(m => m.core_feature_routes),
  },
{
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];
