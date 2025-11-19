import { Component, inject } from '@angular/core';
import { BookDataApiService } from '../api/book-data-api.service';
import { TableModule } from 'primeng/table';
import {rxResource} from '@angular/core/rxjs-interop';
import {ProgressSpinner} from 'primeng/progressspinner';
import {Book} from '../api/book';
import {CurrencyPipe} from '@angular/common';
import {BookItemComponent} from './book-item/book-item.component';
import {Button} from 'primeng/button';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'app-book-list',
  imports: [TableModule, ProgressSpinner, CurrencyPipe, BookItemComponent, Button],
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.scss',
})
export class BookListComponent {
  private bookDataApi = inject(BookDataApiService);
  private router = inject(Router)
  private locateRoute =inject(ActivatedRoute)
  public books = rxResource({
    stream: () => this.bookDataApi.getBooks(),
    defaultValue: [],
  });
  protected expandedRows: { [p: string]: boolean } = {};
  protected showBook(book: Book) {
    console.log(book.isbn,'click')
    this.router.navigate([book.isbn],  {relativeTo: this.locateRoute })
  }

}
