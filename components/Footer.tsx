import Link from "next/link";

function Footer() {
  return (
    <footer id="contact">
      <h2>TorqueFlow 🚘</h2>
      <p>جميع الحقوق محفوظة © 2026 تورك فلو - المركز المتكامل لصيانة وخدمة المركبات.</p>
      <div className="footer-links">
        <Link href="/">الرئيسية</Link>
        <Link href="/about">عن المركز</Link>
        <Link href="/login">بوابة العملاء</Link>
      </div>
    </footer>
  );
}

export default Footer;
