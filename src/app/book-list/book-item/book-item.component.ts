import {Component, input} from '@angular/core';
import {Book} from '../../api/book';
import {CurrencyPipe} from '@angular/common';

@Component({
  selector: 'app-book-item',
  imports: [
    CurrencyPipe
  ],
  templateUrl: './book-item.component.html',
  styleUrl: './book-item.component.scss',
})
export class BookItemComponent {
    public bookItem = input.required<Book>();
}
