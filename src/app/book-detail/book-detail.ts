import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Book } from '../book';
import { BookStore } from '../book-store';

@Component({
  selector: 'app-book-detail',
  imports: [RouterLink],
  templateUrl: './book-detail.html',
  styleUrl: './book-detail.css',
})
export class BookDetail {
  private bookStore = inject(BookStore);

  // todo load this using the id from the route
  book = signal<Book | undefined>(undefined);
}
