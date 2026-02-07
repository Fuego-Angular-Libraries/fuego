import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { LibraryDocumentationComponent } from './features/documentation/pages/library-documentation/library-documentation.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'docs/library/:id',
    component: LibraryDocumentationComponent
  },
  {
    path: 'docs/library/:id/section/:sectionId',
    component: LibraryDocumentationComponent
  }
];
