import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Book } from './book';
import {delay, Observable, of, switchMap, map} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BookDataApiService {
  private http = inject(HttpClient);

  public getBooks(): Observable<Book[]> {
    return of(null).pipe(
      delay(3000),
      switchMap(() =>  this.http.get<Book[]>('http://localhost:4730/books')),
        map(books => books.map(book =>({
          ...book,
          price: book.price && book.price.replace('$', ''),
        }))))
  }
}
