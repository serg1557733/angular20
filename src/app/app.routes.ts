import { Routes } from '@angular/router';
import { BookListComponent } from './book-list/book-list.component';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'books',
  },
  {
    path: 'books',
    loadComponent: () =>
      import('./book-list/book-list.component').then(
        (k) => k.BookListComponent
      ),
  },
];
