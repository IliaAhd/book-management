import type z from "zod";
import type { bookSchema } from "../utils/validators";

export type BookSchemaType = z.input<typeof bookSchema>;

export interface Book extends BookSchemaType {
  id: string;
  available: number;
}

export interface BooksResponse {
  books: Book[];
}
