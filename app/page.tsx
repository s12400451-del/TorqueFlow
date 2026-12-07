function App() {
  return (
    <>
      <nav className="nav">
        <h1 className="logo">NEXUS GARAGE</h1>

        <div className="links">
          <a href="#home">الرئيسية</a>
          <a href="#services">خدماتنا</a>
          <a href="#about">من نحن</a>
          <a href="#contact">تواصل معنا</a>
        </div>

        <div className="btns">
          <a href="/login">تسجيل الدخول</a>
          <a href="/register" className="red">إنشاء حساب</a>
        </div>
      </nav>

      <main>
        <section id="home" className="hero">
          <p className="tag">NEXUS GARAGE MANAGEMENT SYSTEM</p>
          <h2>سيارتك تستحق <span>أفضل عناية</span></h2>
          <p className="desc">
            منصة متكاملة لإدارة خدمات صيانة السيارات،
            ومتابعة مواعيدك وطلبات الصيانة بكل سهولة واحترافية.
          </p>
          <div className="btns">
            <a href="/register" className="red">ابدأ الآن</a>
            <a href="#services" className="out">اكتشف خدماتنا</a>
          </div>
        </section>

        <section id="services" className="services">
          <h2>خدماتنا <span>المميزة</span></h2>
          <p className="desc">كل ما تحتاجه سيارتك في مكان واحد</p>

          <div className="cards">
            <div className="card">
              <div className="icon">🔧</div>
              <h3>الصيانة والإصلاح</h3>
              <p>متابعة أعمال الصيانة وإصلاح الأعطال للحفاظ على أداء سيارتك.</p>
            </div>

            <div className="card">
              <div className="icon">📅</div>
              <h3>حجز المواعيد</h3>
              <p>احجز موعد الصيانة المناسب لك بسهولة وسرعة.</p>
            </div>

            <div className="card">
              <div className="icon">🚘</div>
              <h3>متابعة السيارة</h3>
              <p>تابع حالة سيارتك واطّلع على تفاصيل خدمات الصيانة.</p>
            </div>
          </div>
        </section>

        <section id="about" className="about">
          <h2>لماذا <span>Nexus Garage؟</span></h2>
          <p>
            نسعى إلى توفير تجربة سهلة ومنظمة لإدارة خدمات الكراج،
            من حجز المواعيد إلى متابعة أعمال الصيانة،
            ضمن منصة واحدة تجمع بين السرعة والسهولة والاحترافية.
          </p>
        </section>
      </main>

      <footer id="contact">
        <h2>NEXUS GARAGE</h2>
        <p>نظام ذكي لإدارة الكراجات وخدمات السيارات</p>
        <small>© 2026 Nexus Garage. All rights reserved.</small>
      </footer>
    </>
  );
}

export default App;
