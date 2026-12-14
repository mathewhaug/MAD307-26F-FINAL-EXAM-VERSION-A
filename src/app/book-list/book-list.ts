import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BookStore } from '../book-store';

@Component({
  selector: 'app-book-list',
  imports: [RouterLink],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
})
export class BookList {
  private bookStore = inject(BookStore);

  books = this.bookStore.books;
}
