import { afterRenderEffect, Component, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Book } from '../api/book';
import { BookDataApiService } from '../api/book-data-api.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-book-list',
  imports: [AsyncPipe],
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.scss',
})
export class BookListComponent {
  public books$: Observable<Book[]>;
  protected books?: Book[];

  private bookDataApi = inject(BookDataApiService);
  subscription: any;
  constructor() {
    this.books$ = this.bookDataApi.getBooks();
    this.subscription = this.books$.subscribe((b) => {
      this.books = b;
    });
  }

  onDestroy() {
    this.subscription.unsubscribe();
  }
}
