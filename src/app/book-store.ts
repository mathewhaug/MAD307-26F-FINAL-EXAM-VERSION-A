import { Injectable, signal } from '@angular/core';
import { Book } from './book';

@Injectable({
  providedIn: 'root',
})
export class BookStore {
  // mock data
  readonly books = signal<Book[]>([
    {
      id: 1,
      title: 'The Hobbit',
      author: 'J. R. R. Tolkien',
      year: 1937,
      genre: 'Fantasy',
      pages: 310,
      availability: 'Available',
      dueDate: null,
      branch: 'Main',
      description: 'Bilbo Baggins leaves his quiet home to help a group of dwarves reclaim their mountain from a dragon.',
    },
    {
      id: 2,
      title: 'Pride and Prejudice',
      author: 'Jane Austen',
      year: 1813,
      genre: 'Classic',
      pages: 432,
      availability: 'On Loan',
      dueDate: '2026-12-18',
      branch: 'Riverside',
      description: 'Elizabeth Bennet and Mr. Darcy misjudge each other in a story about manners, money, and marriage.',
    },
    {
      id: 3,
      title: 'Dune',
      author: 'Frank Herbert',
      year: 1965,
      genre: 'Science Fiction',
      pages: 412,
      availability: 'Available',
      dueDate: null,
      branch: 'Westside',
      description: 'Paul Atreides is caught in a struggle for control of a desert planet and its valuable spice.',
    },
  ]);

  //find ONE book by its id
  getBook(id: number): Book | undefined {
    return this.books().find(b => b.id === id);
  }
}
