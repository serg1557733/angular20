import {Component, inject, input, OnInit} from '@angular/core';
import {Book} from '../../api/book';
import {ActivatedRoute} from '@angular/router';
import {HttpClient, httpResource, HttpResourceRef} from '@angular/common/http';
import {CurrencyPipe} from '@angular/common';

@Component({
  selector: 'app-book-details',
  imports: [
    CurrencyPipe
  ],
  templateUrl: './book-details.component.html',
  styleUrl: './book-details.component.scss',
})
export class BookDetailsComponent{
  private route = inject(ActivatedRoute);
  private params = this.route.snapshot.params as Book
  public isbn = input()
  bookInfo = httpResource<Book>(
      () => `http://localhost:4730/books/${this.isbn() || this.params.isbn}`
    )

}
