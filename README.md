# MAD 307 Final Exam - Version A (Riverside Library)

Starter project for the final exam.

## Getting started

```bash
npm install
ng serve
```

Open `http://localhost:4200/`.


## What is in the starter

| File | What it is |
| --- | --- |
| `src/app/book.ts` | `Book` interface |
| `src/app/book-store.ts` | `BookStore` service with three hard-coded books |
| `src/app/book-list/` | `BookList` page, path `''` |
| `src/app/book-detail/` | `BookDetail` page, path `books/:id` |
| `src/app/hold-form/` | `HoldForm` page, path `hold`, plain HTML form |
| `src/app/app.routes.ts` | the routes |

## API documentation

The API is read-only and only supports `GET` requests. No key or login is needed.

### Base URL

```
https://mad307.roadwork.ca/a
```

### Forming a request

Every request is the base URL, then the endpoint path. Every path ends in `.json`.

```
<base url> + <endpoint>
https://mad307.roadwork.ca/a + /books.json
```

### Endpoints

| Method | Endpoint | Returns |
| --- | --- | --- |
| GET | `/books.json` | all books, wrapped in a list response |
| GET | `/books/{id}.json` | one book. Replace `{id}` with the book's id |

#### GET /books.json

Full URL: `https://mad307.roadwork.ca/a/books.json`

The books are **not** returned as a plain array. They are inside `results`:

```json
{
  "count": 12,
  "results": [
    { "id": 1, "title": "The Hobbit", ... },
    { "id": 2, "title": "Pride and Prejudice", ... }
  ]
}
```

| Field | Type | Notes |
| --- | --- | --- |
| `count` | number | how many books are in `results` |
| `results` | array of books | each item has the same shape as a single book below |

#### GET /books/{id}.json

Full URL for book 3: `https://mad307.roadwork.ca/a/books/3.json`

This returns one book object on its own, with no wrapper:

```json
{
  "id": 1,
  "title": "The Hobbit",
  "author": "J. R. R. Tolkien",
  "year": 1937,
  "genre": "Fantasy",
  "pages": 310,
  "availability": "Available",
  "dueDate": null,
  "branch": "Main",
  "description": "Bilbo Baggins leaves his quiet home to help a group of dwarves reclaim their mountain from a dragon."
}
```

| Field | Type | Notes |
| --- | --- | --- |
| `id` | number | 1 to 12 |
| `title` | string | |
| `author` | string | |
| `year` | number | |
| `genre` | string | |
| `pages` | number | |
| `availability` | string | `Available`, `On Loan` or `On Hold` |
| `dueDate` | string or null | a date like `2026-12-18`, or `null` when the book is not on loan |
| `branch` | string | `Main`, `Riverside` or `Westside` |
| `description` | string | |

### Errors

An id that does not exist, for example `/books/99.json`, returns status **404**.

### Tip

Paste any of the URLs above into your browser to see the real data before you write code.
