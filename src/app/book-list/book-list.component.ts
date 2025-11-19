import { Component, inject } from '@angular/core';
import { BookDataApiService } from '../api/book-data-api.service';
import { TableModule } from 'primeng/table';
import {rxResource} from '@angular/core/rxjs-interop';
import {ProgressSpinner} from 'primeng/progressspinner';
import {Book} from '../api/book';
import {of} from 'rxjs';
import {CurrencyPipe} from '@angular/common';

@Component({
  selector: 'app-book-list',
  imports: [TableModule, ProgressSpinner, CurrencyPipe],
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.scss',
})
export class BookListComponent {
  private bookDataApi = inject(BookDataApiService);

  public books = rxResource({
    stream: () => this.bookDataApi.getBooks(),
    defaultValue: [],
  });

}
