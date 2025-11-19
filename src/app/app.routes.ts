import { Routes } from '@angular/router';
import { BookListComponent } from './book-list/book-list.component';
import {BookDetailsComponent} from './book-list/book-details/book-details.component';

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

  {
    path: 'books/:isbn',
    loadComponent: () =>
      import('./book-list/book-details/book-details.component').then(
        (k) => k.BookDetailsComponent
      ),
    data: { bindToComponentInputs: true }
  },
];
