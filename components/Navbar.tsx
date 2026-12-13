interface NavbarProps {
  activePage: "home" | "about";
}

export default function Navbar({ activePage }: NavbarProps) {
  return (
    <nav className="nav">
      <h1 className="logo">TorqueFlow 🚘</h1>

      <div className="links">
        <a href="/" className={activePage === "home" ? "active" : ""}>الرئيسية</a>
        <a href="/#services">خدماتنا</a>
        <a href="/cars" className={activePage === "about" ? "active" : ""}>من نحن</a>
        <a href="#contact">تواصل معنا</a>
      </div>

      <div className="btns">
        <a href="/login">دخول</a>
        <a href="/register" className="red">إنشاء حساب</a>
      </div>
    </nav>
  );
}