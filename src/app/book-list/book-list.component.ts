import { Component, inject } from '@angular/core';
import { BookDataApiService } from '../api/book-data-api.service';
import { TableModule } from 'primeng/table';
import {rxResource} from '@angular/core/rxjs-interop';
import {ProgressSpinner} from 'primeng/progressspinner';

@Component({
  selector: 'app-book-list',
  imports: [TableModule, ProgressSpinner],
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
