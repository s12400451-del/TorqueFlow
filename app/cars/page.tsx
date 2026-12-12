interface Stat {
  value: string;
  label: string;
}

interface Feature {
  title: string;
  desc: string;
}

interface Faq {
  question: string;
  answer: string;
}

const stats: Stat[] = [
  { value: "100%", label: "فحص إلكتروني رقمي" },
  { value: "14K+", label: "مركبة تم فحصها" },
  { value: "Zero", label: "تكاليف مخفية" },
  { value: "100%", label: "قطع غيار أصلية موثقة برقم القطعة" },
];

const features: Feature[] = [
  { title: "💬 محادثة فورية مع المهندس المشرف", desc: "متابعة مباشرة لحالة التعمير والقطع الخارجة" },
  { title: "📄 إرفاق الفواتير والتقارير الرقمية", desc: "حفظ كافة التوصيات وسجل الصيانة الشامل" },
  { title: "⚡ رد فوري خلال ساعات الدوام", desc: "أولوية فائقة للعملاء المسجلين في النظام" },
];

const faqs: Faq[] = [
  { question: "🕒 كم تستغرق الصيانة؟", answer: "تعتمد المدة على نوع الفحص أو الصيانة، وسيتم إبلاغك بالوقت المتوقع فور فحص المركبة." },
  { question: "👤 هل أحتاج حساباً؟", answer: "نعم، لمتابعة سجل الصيانة والفواتير وحجز المواعيد والتواصل مع المهندس المشرف." },
];

const AboutPage = () => {
  return (
    <>
      <nav className="nav">
        <h1 className="logo">TorqueFlow 🚘</h1>

        <div className="links">
          <a href="/">الرئيسية</a>
          <a href="/#services">خدماتنا</a>
          <a href="/cars" className="active">من نحن</a>
          <a href="#contact">تواصل معنا</a>
        </div>

        <div className="btns">
          <a href="/login">دخول</a>
          <a href="/register" className="red">إنشاء حساب</a>
        </div>
      </nav>

      <main>
        <section className="hero">
          <p className="tag">المركز المتخصص للهندسة الميكانيكية</p>
          <h2>
            عن مركز <span>TorqueFlow</span> لخدمات السيارات
          </h2>
          <p className="desc">
            صيانة بفحص واضح وقطع موثقة وفواتير مفصلة. نحن ملتزمون بتقديم أعلى
            مستويات الدقة والشفافية لكل عميل مع أحدث تقنيات التشخيص الميكانيكي والهندسي.
          </p>

          <div className="about-stats">
            {stats.map((stat: Stat) => (
              <div className="stat-box" key={stat.label}>
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="about-section">
          <h2>🕒 أوقات العمل الميداني والاتصال المباشر</h2>
          <p className="desc">
            جدول العمل الأسبوعي واستقبال المركبات، مع قنوات التواصل الفوري لفريق المهندسين.
          </p>

          <div className="cards">
            <div className="card">
              <div className="icon">🕒</div>
              <small>ساعات العمل الرسمية</small>
              <h3>العمل الميداني</h3>
              <p>السبت إلى الخميس: من 8 صباحاً حتى 5 مساءً</p>
              <p>الجمعة: إجازة رسمية للمركز والأنظمة</p>
            </div>

            <div className="card dark-card">
              <div className="icon">📞</div>
              <small>الخط الساخن للمركز</small>
              <h3>اتصال مباشر بالمركز</h3>
              <p>
                للاستفسارات الطارئة أو حجز موعد فحص ميكانيكي سريع، تواصل مع فريق
                الاستقبال مباشرة.
              </p>
              <div className="btns">
                <a href="tel:0599000000" className="red">📞 0599000000</a>
              </div>
            </div>

            <div className="card">
              <div className="icon">🛡️</div>
              <small>الاعتماد والتوثيق</small>
              <h3>ضمان شامل معتمد</h3>
              <p>
                فواتير رقمية وسجلات صيانة سحابية فورية وموثقة برقم القطعة ومعتمدة
                لدى كافة الفروع والمراكز الفنية.
              </p>
              <p className="badge-ok">✅ معايير قياسية 100%</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <div className="portal-box">
            <div className="portal-header">
              <div>
                <h3>🛡️ بوابة تواصل العملاء المعتمدة <span>تأمين رقمي</span></h3>
                <p>قناة لاستفسارات الصيانة والتواصل المباشر مع المهندس المشرف.</p>
              </div>
              <span className="lock-note">🔒 التواصل متاح حصرياً بعد تسجيل الدخول</span>
            </div>

            <div className="portal-grid">
              <div className="portal-info">
                <h4>لماذا يشترط تسجيل الدخول للتواصل؟</h4>
                <p>
                  لضمان دقة المتابعة التقنية وربط استفسارك بملف المركبة الفني وسجلات
                  الصيانة الدورية، يتم استقبال رسائل وتذاكر الدعم حصرياً عبر حسابك
                  الشخصي لتوثيق جميع الإرشادات والأسعار رسمياً.
                </p>
                <div className="btns">
                  <a href="/login" className="red">تسجيل الدخول للمراسلة</a>
                  <a href="/register">إنشاء حساب جديد</a>
                </div>
              </div>

              <div className="portal-features">
                <h4>مزايا مركز المحادثة المعتمد:</h4>
                {features.map((feature: Feature) => (
                  <div className="feature-item" key={feature.title}>
                    <strong>{feature.title}</strong>
                    <p>{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="faq-section">
          <p className="tag">الأسئلة الأكثر تداولاً</p>
          <h2>إجابات واضحة وشفافة</h2>

          <div className="faq-box">
            {faqs.map((faq: Faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}

            <div className="location-card">
              <div>
                <h4>📍 موقع مركز خدمات السيارات الرئيسي</h4>
                <p>المنطقة الصناعية النموذجية - مبنى خدمة المحركات والأنظمة</p>
              </div>
              <div className="btns">
                <a href="#contact" className="out">عرض على الخريطة</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact">
        <h2>TorqueFlow 🚘</h2>
        <p>جميع الحقوق محفوظة © 2026 تورك فلو - المركز المتكامل لصيانة وخدمة المركبات.</p>
        <div className="footer-links">
          <a href="/">الرئيسية</a>
          <a href="/login">بوابة العملاء</a>
        </div>
      </footer>
    </>
  );
};

export default AboutPage;