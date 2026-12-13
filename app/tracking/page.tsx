import "./tracking.css";

export default function TrackingPage() {
  return (
    <>
      <nav className="nav">
        <h1 className="logo">TorqueFlow 🚘</h1>

        <div className="links">
          <a href="/">الرئيسية</a>
          <a href="/#services">خدماتنا</a>
          <a href="/about">من نحن</a>
          <a href="/dashboard">لوحة التحكم</a>
          <a href="/tracking" className="active">تتبع الصيانة</a>
        </div>

        <div className="btns">
          <a href="/login">دخول</a>
          <a href="/register" className="red">تسجيل الدخول</a>
        </div>
      </nav>

      <main className="tr-page">

        {/* 1. العنوان واختيار المركبة */}
        <section className="tr-box tr-header">
          <div>
            <p className="tag">● نظام المراقبة الحية | LIVE TELEMETRY</p>
            <h1>تتبع الصيانة الحالية</h1>
            <p className="tr-gray">متابعة مسار صيانة مركبتك خطوة بخطوة حتى الاستلام بأعلى معايير الدقة والشفافية.</p>
          </div>

          <div>
            <p>المركبة المحددة</p>
            <select className="tr-select">
              <option>Toyota Corolla 2018 (لوحة: 12-345)</option>
            </select>
          </div>
        </section>

        {/* 2. مسار الصيانة */}
        <section className="tr-box">
          <div className="tr-row">
            <h2>مسار مركز خدمات السيارات الهندسي</h2>
            <small className="tr-pill">رقم أمر العمل: #NX-8824</small>
          </div>

          <div className="tr-steps">
            <div className="tr-step">
              <div className="tr-step-top">
                <div className="tr-circle">✓</div>
                <small className="tr-pill">مكتمل</small>
              </div>
              <h3>1. جديد</h3>
              <p>تم استلام المركبة وفتح بطاقة التقرير</p>
            </div>

            <div className="tr-step">
              <div className="tr-step-top">
                <div className="tr-circle">✓</div>
                <small className="tr-pill">مكتمل</small>
              </div>
              <h3>2. فحص</h3>
              <p>تشخيص كمبيوتر وفحص منظومة الكوابح</p>
            </div>

            <div className="tr-step active">
              <div className="tr-step-top">
                <div className="tr-circle">🔧</div>
                <small className="tr-pill">جاري العمل</small>
              </div>
              <h3>3. إصلاح</h3>
              <p>تبديل القمصات وفحص زيت البريك وتفريغ الهواء</p>
            </div>

            <div className="tr-step wait">
              <div className="tr-step-top">
                <div className="tr-circle">⏳</div>
                <small className="tr-pill">انتظار</small>
              </div>
              <h3>4. جاهزة</h3>
              <p>اختبار القيادة ومطابقة معايير السلامة</p>
            </div>

            <div className="tr-step wait">
              <div className="tr-step-top">
                <div className="tr-circle">🔑</div>
                <small className="tr-pill">قادمة</small>
              </div>
              <h3>5. تم التسليم</h3>
              <p>إصدار الشهادة وإعادة المفتاح للعميل</p>
            </div>
          </div>

          <div className="tr-report">
            <b>تقرير المركز المباشر (الفني المختص: م. وسيم نجار)</b>
            <p>تم استبدال أقراص الفرامل الأمامية بنجاح، جاري الآن استبدال سائل الهيدروليك DOT-4 وإجراء المعايرة الإلكترونية.</p>
          </div>
        </section>

        {/* 3. بيانات الأمر + الملخص المالي */}
        <div className="tr-grid">

          <section className="tr-box tr-main">
            <div className="tr-row">
              <h2>بيانات أمر الصيانة - مركز خدمات السيارات</h2>
              <small className="tr-pill orange">محطة العمل #3</small>
            </div>

            <div className="tr-two">
              <div className="tr-info">
                <small>نوع الخدمة المطلوبة</small>
                <p>فحص فرامل وتغيير سائل هيدروليك</p>
              </div>
              <div className="tr-info">
                <small>الموعد المحدد للدخول</small>
                <p>24/05/2026 - 10:30 ص</p>
              </div>
            </div>

            <div className="tr-info">
              <b>وصف المشكلة (المدخل من العميل)</b>
              <p className="tr-quote">"صوت صفير عند التوقف المفاجئ وضعف خفيف في استجابة الدواسة عند المنحدرات الطويلة."</p>
            </div>

            <p className="tr-note">حدّث الصفحة لرؤية آخر حالة يتم تحديثها فورياً من قبل الفنيين عبر شاشات خدمات السيارات المركزية.</p>
          </section>

          <section className="tr-box tr-side">
            <h2>الملخص المالي المعتمد</h2>

            <div className="tr-total">
              <small>التكلفة المبدئية المعتمدة</small>
              <p className="tr-price">₪150</p>
              <small className="tr-pill">قيد التجهيز في الفاتورة النهائية</small>
            </div>

            <div className="tr-item">
              <p>سائل فرامل شل DOT4:</p>
              <b>₪65</b>
            </div>
            <div className="tr-item">
              <p>أجور فحص وتركيب:</p>
              <b>₪85</b>
            </div>
            <div className="tr-item">
              <p>فحص سلامة عام مجاني:</p>
              <b className="tr-red">₪0</b>
            </div>

            <button className="tr-btn">تحديث الحالة الآن</button>
          </section>

        </div>

        {/* 4. التوثيق المرئي */}
        <section className="tr-box">
          <div className="tr-row">
            <h2>التوثيق المرئي للفحص - مركز خدمات السيارات</h2>
            <small className="tr-gray">تم التحديث منذ 18 دقيقة</small>
          </div>

          <div className="tr-photos">
            <div className="tr-photo">
              <img src="/work1.jpg" alt="" />
              <p>فحص سماكة الديسك الأمامي</p>
            </div>
            <div className="tr-photo">
              <img src="/work2.jpg" alt="" />
              <p>سحب وتنظيف زيت الهيدروليك</p>
            </div>
            <div className="tr-photo">
              <img src="/work3.jpg" alt="" />
              <p>معايرة حساسات ABS الإلكترونية</p>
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
}