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
          <a href="/register" className="red">تسجيل الدخول</a>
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
            <div className="card">
              <div className="icon">🔧</div>
              <h3>تغيير زيت</h3>
              <p>تغيير زيت المحرك المعتمد مع فلتر أصلي وفحص مستوى السوائل الأساسية وحالة المحرك.</p>
              <div className="price-row">
                <span>السعر</span>
                <strong>120 ₪</strong>
              </div>
            </div>

            <div className="card">
              <div className="icon">⚙️</div>
              <h3>فحص فرامل</h3>
              <p>معاينة سماكة التيل، ديسكات الفرامل، ونظام مانع الانزلاق وسلامة الهيدروليك الإلكتروني.</p>
              <div className="price-row">
                <span>السعر</span>
                <strong>150 ₪</strong>
              </div>
            </div>

            <div className="card">
              <div className="icon">🛞</div>
              <h3>إطارات وميزان</h3>
              <p>ميزان ليزري إلكتروني دقيق، تدوير الإطارات، وموازنة وضغط هواء الحساسات TPMS.</p>
              <div className="price-row">
                <span>السعر</span>
                <strong>200 ₪</strong>
              </div>
            </div>

            <div className="card">
              <div className="icon">❄️</div>
              <h3>تكييف وتبريد</h3>
              <p>فحص التسريب، تعبئة غاز الفريون R134a/R1234yf مع تنظيف دورة التبريد وفلتر الكابينة.</p>
              <div className="price-row">
                <span>السعر</span>
                <strong>250 ₪</strong>
              </div>
            </div>

            <div className="card">
              <div className="icon">💻</div>
              <h3>فحص كمبيوتر</h3>
              <p>تشخيص أعطال المحرك والكمبيوتر ECU عبر أجهزة مسح متقدمة مع طباعة تقرير رقمي.</p>
              <div className="price-row">
                <span>السعر</span>
                <strong>100 ₪</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="how-it-works">
          <p className="tag">آلية عمل مبسطة</p>
          <h2>كيف تعمل؟</h2>
          <p className="desc">
            رحلة صيانة سهلة، رقمية وسلسة تضمن راحتك وتجعلك مطّلعاً دائماً بكل مرحلة من المركز.
          </p>

          <div className="cards">
            <div className="card">
              <div className="step-num">1</div>
              <h3>أنشئ حساباً وأضف سيارتك</h3>
              <p>سجل بياناتك وبيانات المركبة لمرة واحدة فقط لتحصل على تذكير وملف صيانة مستقبلي.</p>
            </div>

            <div className="card">
              <div className="step-num">2</div>
              <h3>اطلب الصيانة بسهولة</h3>
              <p>حدد نوع الخدمة، صف المشكلة بدقة، واختر الموعد المناسب لزيارة مركز الصيانة.</p>
            </div>

            <div className="card">
              <div className="step-num">3</div>
              <h3>تابع الحالة مباشرة</h3>
              <p>شاهد مسار العمل خطوة بخطوة من الفحص الأولي مروراً بالإصلاح وحتى مرحلة "جاهزة".</p>
            </div>

            <div className="card">
              <div className="step-num highlight-num">4</div>
              <h3>استلم سيارتك وفاتورتك</h3>
              <p>استلم سيارتك بجاهزية تامة وفاتورة واضحة مفصلة بقطع الغيار والضمان المعتمد.</p>
            </div>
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
          <a href="/about">عن المركز</a>
          <a href="/login">بوابة العملاء</a>
        </div>
      </footer>
    </>
  );
}

export default HomePage;