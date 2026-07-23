import { FaGithub, FaLinkedin } from "react-icons/fa";
import { NavLink } from "react-router";
import { date, weak } from "../utils/date";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">
          <svg viewBox="0 0 24 24">
            <path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4V4zm16 0h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6V4z" />
          </svg>
        </div>
        <div className="brand-text">
          <div className="t1">دفتر کتابخانه</div>
          <div className="t2">
            <span>{date()}</span>
            <span>{weak()}</span>
          </div>
        </div>
      </div>
      <nav className="tabs">
        <NavLink className="tab-btn" to="/">
          <span>داشبورد</span>
        </NavLink>
        <NavLink className="tab-btn" to="/books">
          <span>کتاب‌ها</span>
        </NavLink>
        <NavLink className="tab-btn" to="/members">
          <span>کاربرها</span>
        </NavLink>
        <NavLink className="tab-btn" to="/loans">
          <span>امانت‌ها</span>
        </NavLink>
        <NavLink className="tab-btn" to="/contact">
          <span>تماس با ما</span>
        </NavLink>
      </nav>
      <div className="sidebar-foot">
        <a
          href="https://www.linkedin.com/in/ilia-ahadi"
          target="_blank"
          rel="noopener"
          title="Linkedin"
        >
          <FaLinkedin />
        </a>
        <a
          href="https://github.com/iliaahd"
          target="_blank"
          rel="noopener"
          title="Github"
        >
          <FaGithub />
        </a>
      </div>
    </aside>
  );
}
