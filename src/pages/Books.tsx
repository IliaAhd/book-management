import { useState } from "react";
import BookForm from "../components/Books/BookForm";
import BooksList from "../components/Books/BooksList";
import Topbar from "../components/Topbar";
import useDebounce from "../hooks/useDebounce";

export default function Books() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, debounced] = useDebounce();

  return (
    <>
      <Topbar
        title="کتاب‌ها"
        description="مدیریت موجودی و مشخصات کتاب‌ها"
        btn="+ کتاب جدید"
        onClick={() => setIsOpen(true)}
      />

      {isOpen && <BookForm onCloseModal={() => setIsOpen(false)} />}

      <div className="content">
        <div className="toolbar">
          <div className="search-wrap">
            <input
              type="text"
              placeholder="جستجوی عنوان، نویسنده یا دسته…"
              {...input}
            />
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-3.8-3.8" />
            </svg>
          </div>
        </div>

        <BooksList query={debounced} />
      </div>
    </>
  );
}
