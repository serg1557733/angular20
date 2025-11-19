import { Component, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Book } from '../api/book';
import { BookDataApiService } from '../api/book-data-api.service';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-book-list',
  imports: [TableModule],
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.scss',
})
export class BookListComponent {
  private bookDataApi = inject(BookDataApiService);

  public books = rxResource({
    stream: this.bookDataApi.getBooks(),
    defaultValue: [],
  });
}
