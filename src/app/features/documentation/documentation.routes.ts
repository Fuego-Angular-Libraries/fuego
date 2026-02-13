/**
 * Documentation Routes
 */

import { Routes } from '@angular/router';
import { DocumentationComponent } from './documentation.component';
import { LibraryOverviewComponent } from './pages/library-overview/library-overview.component';

export const DOCUMENTATION_ROUTES: Routes = [
  {
    path: '',
    component: DocumentationComponent,
    children: [
      {
        path: '',
        component: LibraryOverviewComponent,
      },
      {
        path: 'library/:id',
        component: LibraryOverviewComponent,
      },
    ],
  },
];
