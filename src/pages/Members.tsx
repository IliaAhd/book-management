import { useState } from "react";
import MemberForm from "../components/Members/MemberForm";
import Topbar from "../components/Topbar";
import MembersList from "../components/Members/MembersList";
import useDebounce from "../hooks/useDebounce";

export default function Members() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, debounced] = useDebounce();

  return (
    <>
      <Topbar
        title="کاربرها"
        description="مدیریت کاربران کتابخانه"
        btn="+ عضو جدید"
        onClick={() => setIsOpen(true)}
      />

      {isOpen && <MemberForm onCloseModal={() => setIsOpen(false)} />}

      <div className="content">
        <div className="toolbar">
          <div className="search-wrap">
            <input
              type="text"
              placeholder="جستجوی نام یا شماره تماس…"
              {...input}
            />
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-3.8-3.8" />
            </svg>
          </div>
        </div>

        <MembersList query={debounced} />
      </div>
    </>
  );
}
