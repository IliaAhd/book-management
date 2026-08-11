import { useEffect } from "react";
import NProgress from "../utils/progress";

export default function Loader() {
  useEffect(() => {
    NProgress.start();
    return () => {
      NProgress.done();
    };
  }, []);

  return (
    <div className="pending">
      <span className="book-loader"></span>
      <div>در حال بارگذاری، لطفا کمی صبر کنید...</div>
    </div>
  );
}
