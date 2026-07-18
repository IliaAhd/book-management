import { useState } from "react";
import Topbar from "../components/Topbar";
import LoanForm from "../components/Loans/LoanForm";
import LoansList from "../components/Loans/LoansList";
import useDebounce from "../hooks/useDebounce";

export default function Loans() {
  const [input, debounced] = useDebounce();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Topbar
        title="امانت‌ها"
        description="ثبت امانت، بازگشت و پیگیری دیرکرد"
        btn="+ ثبت امانت"
        onClick={() => setIsOpen(true)}
      />

      {isOpen && <LoanForm onCloseModal={() => setIsOpen(false)} />}

      <div className="content">
        <div className="toolbar">
          <div className="search-wrap">
            <input type="text" placeholder="جستجوی کتاب یا عضو…" {...input} />
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-3.8-3.8" />
            </svg>
          </div>
        </div>

        <div className="tbl-wrap">
          <table>
            <thead>
              <tr>
                <th>کتاب</th>
                <th>عضو</th>
                <th>تاریخ امانت</th>
                <th>سررسید</th>
                <th>وضعیت</th>
                <th>عملیات</th>
              </tr>
            </thead>
            <tbody>
              <LoansList query={debounced} />
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
