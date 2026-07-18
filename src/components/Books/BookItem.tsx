import { useState } from "react";
import useLibraryMutation from "../../hooks/useLibraryMutation";
import type { Book } from "../../types/book";
import { errorToast, successToast } from "../../utils/toast";
import BookForm from "./BookForm";
import RemoveModal from "../RemoveModal";

export default function BookItem({ book }: { book: Book }) {
  const [showRemoveModal, setShowRemoveModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const { mutate, isPending } = useLibraryMutation({
    key: "books",
    onSuccess: () => {
      successToast(`کتاب ${book.title} با موفقیقت حذف شد.`);
      setShowRemoveModal(false);
    },
    onError: (error) => {
      errorToast(error.message);
    },
  });

  return (
    <div className="idx-card">
      <div className="top-row">
        <span className="call-no">{book.callNo}</span>
        <span
          className={`stamp-badge ${book.copies > 0 ? "stamp-ok" : "stamp-out"}`}
        >
          {book.copies > 0 ? `${book.copies} موجود` : "ناموجود"}
        </span>
      </div>
      <h3>{book.title}</h3>
      <div className="author">{book.author}</div>
      <div className="meta-line">
        <span>دسته</span>
        <b>{book.category}</b>
      </div>
      <div className="meta-line">
        <span>تعداد نسخه</span>
        <b>{book.copies}</b>
      </div>
      <div className="card-actions">
        <button
          className="btn btn-ghost btn-sm"
          type="button"
          onClick={() => setShowEditModal(true)}
        >
          ویرایش
        </button>
        <button
          className="btn btn-danger btn-sm"
          type="button"
          onClick={() => setShowRemoveModal(true)}
        >
          حذف
        </button>
      </div>

      {showRemoveModal && (
        <RemoveModal
          title="حذف کتاب"
          description={`آیا از حذف کتاب «${book.title}» مطمئن هستید؟ این عملیات قابل بازگشت نیست.`}
          onCloseModal={() => setShowRemoveModal(false)}
          onDelete={() => mutate({ id: book.id })}
          loading={isPending}
        />
      )}

      {showEditModal && (
        <BookForm
          onCloseModal={() => setShowEditModal(false)}
          editValues={book}
        />
      )}
    </div>
  );
}
