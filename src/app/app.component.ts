import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BookDataApiService } from './api/book-data-api.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'angular-schulung';
}
