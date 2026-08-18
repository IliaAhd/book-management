import { FaGithub, FaLinkedin } from "react-icons/fa";
import Topbar from "../components/Topbar";

const socialLinks = [
  {
    label: "لینکدین",
    description: "برای ارتباط حرفه‌ای و مشاهدهٔ سوابق کاری",
    href: "https://www.linkedin.com/in/ilia-ahadi",
    handle: "linkedin.com/in/ilia-ahadi",
    icon: FaLinkedin,
  },
  {
    label: "گیت‌هاب",
    description: "برای مشاهدهٔ پروژه‌ها و کدهای من",
    href: "https://github.com/IliaAhadi",
    handle: "github.com/iliaahd",
    icon: FaGithub,
  },
];

export default function Contact() {
  return (
    <>
      <Topbar
        title="تماس با ما"
        description="از طریق شبکه‌های اجتماعی با ما در ارتباط باشید"
      />

      <section className="content contact-page" dir="rtl">
        <div className="contact-intro">
          <h2>راه‌های ارتباطی</h2>
          <p>
            برای همکاری، پیشنهاد یا پیگیری پروژه‌ها می‌توانید از طریق لینکدین یا
            گیت‌هاب پیام دهید.
          </p>
        </div>

        <div className="contact-grid">
          {socialLinks.map(
            ({ label, description, href, handle, icon: Icon }) => (
              <a
                className="contact-card"
                href={href}
                key={label}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon aria-hidden="true" />
                <div>
                  <h3>{label}</h3>
                  <p>{description}</p>
                  <span dir="ltr">{handle}</span>
                </div>
              </a>
            ),
          )}
        </div>
      </section>
    </>
  );
}
