import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

function NotFound() {
  return (
    <>
      <Navbar />
      <main className="not-found-page">
        <h1>404</h1>
        <h2>الصفحة غير موجودة</h2>
        <p>عذراً، الصفحة التي تبحث عنها غير متوفرة أو تم نقلها.</p>
        <Link href="/" className="not-found-link">
          العودة إلى الرئيسية
        </Link>
      </main>
      <Footer />
    </>
  );
}

export default NotFound;
