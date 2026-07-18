import { useBooks } from "../../hooks/useLibrary";
import type { Book } from "../../types/book";
import BookItem from "./BookItem";

export default function BooksList({ query }: { query?: string }) {
  const { data, isPending, isError, error, refetch } = useBooks(query);

  if (isPending) {
    return (
      <div className="loading-container">
        <div>در حال بارگذاری...</div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="error-container">
        <p>خطا: {error.message}</p>
        <button className="btn btn-primary" onClick={() => refetch()}>
          تلاش مجدد
        </button>
      </div>
    );
  }

  if (!data.books || data.books.length === 0) {
    return (
      <div className="empty-note">کتابی یافت نشد. یک کتاب جدید اضافه کنید.</div>
    );
  }

  return (
    <div className="card-grid">
      {data.books.map((book: Book) => (
        <BookItem key={book.id} book={book} />
      ))}
    </div>
  );
}
