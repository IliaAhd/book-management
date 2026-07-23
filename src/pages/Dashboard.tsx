import { FiArrowLeft } from "react-icons/fi";
import Spinner from "../components/Spinner";
import Topbar from "../components/Topbar";
import { useAuth } from "../hooks/useAuth";
import { useDashboard } from "../hooks/useLibrary";
import { date } from "../utils/date";

export default function Dashboard() {
  const { data, isPending } = useDashboard();
  const { user, logout } = useAuth();

  return (
    <>
      <Topbar
        title="داشبورد"
        description="نمای کلی وضعیت کتابخانه"
        btn={"خروج از حساب"}
        onClick={logout}
      />

      <div className="content">
        <div className="user">
          <div>
            <span>نام کاربری:</span> <span>{user?.name}</span>
          </div>
          <div>
            <span>ایمیل:</span> <span>{user?.email}</span>
          </div>
        </div>

        <div className="stat-row">
          <div className="stat-card">
            <div className="lbl">مجموع نسخه‌های کتاب</div>
            <div className="val">
              {isPending ? <Spinner /> : data?.totalCopies}
            </div>
          </div>
          <div className="stat-card">
            <div className="lbl">تعداد اعضا</div>
            <div className="val">
              {isPending ? <Spinner /> : data?.memberCount}
            </div>
          </div>
          <div className="stat-card">
            <div className="lbl">امانت‌های فعال</div>
            <div className="val">
              {isPending ? <Spinner /> : data?.activeLoans}
            </div>
          </div>
          <div className={`stat-card ${data?.overdueLoans ? "warn" : ""}`}>
            <div className="lbl">دیرکردها</div>
            <div className="val">
              {isPending ? <Spinner /> : data?.overdueLoans}
            </div>
          </div>
        </div>
        <div className="dash-grid">
          <div>
            <h3 className="panel-title">نزدیک‌ترین سررسیدها</h3>
            <div className="mini-list">
              {data?.upcomingDue && data.upcomingDue.length ? (
                data?.upcomingDue.map((due) => (
                  <div className="mini-row" key={due.id}>
                    <span
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                      }}
                    >
                      <span>{due.bookTitle}</span>
                      <FiArrowLeft />
                      <span className="muted">{due.memberName}</span>
                      <span className="muted">({due.memberPhone})</span>
                    </span>
                    <span
                      style={{
                        color: due.overdue
                          ? "var(--stamp)"
                          : "var(--forest-dark)",
                        fontSize: "12px",
                      }}
                    >
                      {due.overdue && "(دیرکرد)"} {date(due.dueDate)}
                    </span>
                  </div>
                ))
              ) : (
                <div className="empty-note">
                  در حال حاضر امانت فعالی وجود ندارد.
                </div>
              )}
            </div>
          </div>
          <div>
            <h3 className="panel-title">کتاب‌های بدون نسخه موجود</h3>
            <div className="mini-list">
              {data?.outOfStock && data.outOfStock.length ? (
                data?.outOfStock.map((book) => (
                  <div className="mini-row" key={book.id}>
                    <span>{book.title}</span>
                    <span className="muted">{book.callNo}</span>
                  </div>
                ))
              ) : (
                <div className="empty-note">همه کتاب‌ها موجودی دارند.</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
