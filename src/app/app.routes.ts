/**
 * Application Routes
 * Rutas principales de la aplicación con layout compartido
 */

import { Routes } from '@angular/router';
import { LayoutComponent } from './features/layout/layout.component';
import { HOME_ROUTES } from './features/home/home.routes';
import { DOCUMENTATION_ROUTES } from './features/documentation/documentation.routes';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: '',
        children: HOME_ROUTES,
      },
      {
        path: 'docs',
        children: DOCUMENTATION_ROUTES,
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
