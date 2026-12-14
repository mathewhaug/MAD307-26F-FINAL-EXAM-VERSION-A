import { Routes } from '@angular/router';
import { BookList } from './book-list/book-list';
import { BookDetail } from './book-detail/book-detail';
import { HoldForm } from './hold-form/hold-form';

export const routes: Routes = [
  { path: '', component: BookList },
  { path: 'books/:id', component: BookDetail },
  { path: 'hold', component: HoldForm },
  { path: '**', redirectTo: '' },
];
