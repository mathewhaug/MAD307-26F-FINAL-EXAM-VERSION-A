//one book from the api
export interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  genre: string;
  pages: number;
  availability: string;
  dueDate: string | null;
  branch: string;
  description: string;
}
