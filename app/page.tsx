interface Service {
  icon: string;
  title: string;
  desc: string;
  price: number;
}

interface Step {
  num: number;
  title: string;
  desc: string;
}

const services: Service[] = [
  { icon: "🔧", title: "تغيير زيت", price: 120, desc: "تغيير زيت المحرك المعتمد مع فلتر أصلي وفحص مستوى السوائل الأساسية وحالة المحرك." },
  { icon: "⚙️", title: "فحص فرامل", price: 150, desc: "معاينة سماكة التيل، ديسكات الفرامل، ونظام مانع الانزلاق وسلامة الهيدروليك الإلكتروني." },
  { icon: "🛞", title: "إطارات وميزان", price: 200, desc: "ميزان ليزري إلكتروني دقيق، تدوير الإطارات، وموازنة وضغط هواء الحساسات TPMS." },
  { icon: "❄️", title: "تكييف وتبريد", price: 250, desc: "فحص التسريب، تعبئة غاز الفريون R134a/R1234yf مع تنظيف دورة التبريد وفلتر الكابينة." },
  { icon: "💻", title: "فحص كمبيوتر", price: 100, desc: "تشخيص أعطال المحرك والكمبيوتر ECU عبر أجهزة مسح متقدمة مع طباعة تقرير رقمي." },
];

const steps: Step[] = [
  { num: 1, title: "أنشئ حساباً وأضف سيارتك", desc: "سجل بياناتك وبيانات المركبة لمرة واحدة فقط لتحصل على تذكير وملف صيانة مستقبلي." },
  { num: 2, title: "اطلب الصيانة بسهولة", desc: "حدد نوع الخدمة، صف المشكلة بدقة، واختر الموعد المناسب لزيارة مركز الصيانة." },
  { num: 3, title: "تابع الحالة مباشرة", desc: 'شاهد مسار العمل خطوة بخطوة من الفحص الأولي مروراً بالإصلاح وحتى مرحلة "جاهزة".' },
  { num: 4, title: "استلم سيارتك وفاتورتك", desc: "استلم سيارتك بجاهزية تامة وفاتورة واضحة مفصلة بقطع الغيار والضمان المعتمد." },
];

function HomePage() {
  return (
    <>
      <nav className="nav">
        <h1 className="logo">TorqueFlow 🚘</h1>

        <div className="links">
          <a href="/" className="active">الرئيسية</a>
          <a href="#services">خدماتنا</a>
          <a href="/cars">من نحن</a>
          <a href="#contact">تواصل معنا</a>
        </div>

        <div className="btns">
          <a href="/login">دخول</a>
          <a href="/register" className="red">إنشاء حساب</a>
        </div>
      </nav>

      <main>
        <section className="hero">
          <div className="hero-grid">
            <div className="hero-text">
              <p className="tag">المركز المتخصص في خدمات وصيانة المركبات</p>
              <h2>
                مركز <span>TorqueFlow</span> لخدمات وصيانة المركبات
              </h2>
              <p className="desc">
                سجّل سيارتك وتابع طلبات الصيانة وتكلفة حالتها حتى التسليم بأعلى دقة
                هندسية وشفافية كاملة.
              </p>

              <div className="btns">
                <a href="/register" className="red">تسجيل صيانة</a>
                <a href="#services" className="out">تعرف على خدماتنا ومزايانا</a>
              </div>

              <div className="hero-badges">
                <span>⭐ قطع غيار أصلية وموثقة</span>
                <span>⭐ فحص هندسي بالكمبيوتر</span>
                <span>⭐ مواعيد تسليم دقيقة</span>
              </div>
            </div>

            <div className="hero-stats">
              <div className="stat-card">
                <span>👁️</span>
                <h3>100%</h3>
                <p>الشفافية الكاملة بالتكلفة</p>
              </div>

              <div className="stat-card">
                <span>📋</span>
                <h3>40+</h3>
                <p>نقطة فحص ميكانيكي</p>
              </div>

              <div className="stat-card highlight-card">
                <span>🛡️</span>
                <h3>ضمان</h3>
                <p>شامل الصيانة والقطع</p>
              </div>

              <div className="stat-card">
                <span>⚡</span>
                <h3>مباشر</h3>
                <p>تحديث فوري لكل أمر</p>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="services">
          <p className="tag">قائمة خدمات شاملة ومتكاملة</p>
          <h2>خدماتنا الميكانيكية والكهربائية</h2>
          <p className="desc">
            أسعار مقدّرة وواضحة ومثبتة بالعملة المحلية مع تقرير تشخيصي شامل قبل
            البدء بأي عمل لضمان أقصى درجات الثقة.
          </p>

          <div className="cards">
            {services.map((service: Service) => (
              <div className="card" key={service.title}>
                <div className="icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <div className="price-row">
                  <span>السعر</span>
                  <strong>{service.price} ₪</strong>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="how-it-works">
          <p className="tag">آلية عمل مبسطة</p>
          <h2>كيف تعمل؟</h2>
          <p className="desc">
            رحلة صيانة سهلة، رقمية وسلسة تضمن راحتك وتجعلك مطّلعاً دائماً بكل مرحلة من المركز.
          </p>

          <div className="cards">
            {steps.map((step: Step) => (
              <div className="card" key={step.num}>
                <div className={step.num === 4 ? "step-num highlight-num" : "step-num"}>
                  {step.num}
                </div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="banner-box">
            <div>
              <h3>مستعد لبدء الصيانة؟</h3>
              <p>انضم إلينا الآن وأدر جميع مركباتك بمقاييس احترافية.</p>
            </div>
            <div className="btns">
              <a href="/register" className="red">دخول / إضافة سيارة ←</a>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact">
        <h2>TorqueFlow 🚘</h2>
        <p>جميع الحقوق محفوظة © 2026 تورك فلو - المركز المتكامل لصيانة وخدمة المركبات.</p>
        <div className="footer-links">
          <a href="/cars">عن المركز</a>
          <a href="/login">بوابة العملاء</a>
        </div>
      </footer>
    </>
  );
}

export default HomePage;