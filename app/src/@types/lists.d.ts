import type { Book } from "./books";

export type IUserList = {
  id: number;
  name: string;
  books: Book[];
}