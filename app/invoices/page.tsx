import "./invoices.css";

export default function InvoicesPage() {
  return (
    <>
      <nav className="nav">
        <h1 className="logo">TorqueFlow 🚘</h1>

        <div className="links">
          <a href="/">الرئيسية</a>
          <a href="/#services">خدماتنا</a>
          <a href="/about">من نحن</a>
          <a href="/dashboard">لوحة التحكم</a>
          <a href="/tracking">تتبع الصيانة</a>
          <a href="/invoices" className="active">الفواتير</a>
        </div>

        <div className="btns">
          <a href="/login">دخول</a>
          <a href="/register" className="red">تسجيل الدخول</a>
        </div>
      </nav>

      <main className="iv-page">

        {/* 1. العنوان */}
        <section className="iv-box iv-row iv-header">
          <div>
            <p className="tag">📄 بوابة الحسابات المعتمدة</p>
            <h1>سجل الفواتير والمدفوعات</h1>
            <p className="iv-gray">مراجعة المعاملات الدورية، تفاصيل قطع الغيار الأصلية، وتنزيل الإيصالات المالية المعتمدة.</p>
          </div>

          <div className="iv-buttons">
            <button className="iv-btn">🖨 طباعة السجل العام</button>
            <button className="iv-btn orange">✓ الفاتورة المحددة (#NX-1042)</button>
          </div>
        </section>

        {/* 2. الإحصائيات */}
        <section className="iv-stats">
          <div className="iv-stat">
            <div className="iv-row">
              <small>إجمالي المصروفات الصافية</small>
              <div className="iv-icon">👛</div>
            </div>
            <p>₪266</p>
            <small className="iv-ok">✓ شامل ضريبة القيمة المضافة والفحص الدوري</small>
          </div>

          <div className="iv-stat">
            <div className="iv-row">
              <small>عدد المعاملات والفواتير</small>
              <div className="iv-icon">◈</div>
            </div>
            <p>2 <small>أمر صيانة مصدق</small></p>
            <small>تحديث مباشر من ورشة TorqueFlow</small>
          </div>

          <div className="iv-stat">
            <div className="iv-row">
              <small>الفواتير المسددة بالكامل</small>
              <div className="iv-icon">✔</div>
            </div>
            <p className="iv-ok">2 <small>من أصل 2 (100%)</small></p>
            <small className="iv-ok">✓ لا توجد مبالغ مستحقة أو قيد التحصيل</small>
          </div>
        </section>

        {/* 3. الجدول */}
        <section className="iv-blue">
          <div className="iv-row">
            <h2>🧾 أوامر الصيانة والسجلات المالية</h2>
            <small className="iv-green">● كافة الفواتير تحمل شهادة ضمان هندسي 6 أشهر</small>
          </div>

          <div className="iv-table-wrap">
            <table className="iv-table">
              <thead>
                <tr>
                  <th>رقم الطلب</th>
                  <th>السيارة والخدمة المنفذة</th>
                  <th>تاريخ الإغلاق</th>
                  <th>حالة التسوية</th>
                  <th>الإجمالي الصافي</th>
                  <th>الإجراءات</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td className="iv-num">#NX-1042</td>
                  <td>
                    <b>Toyota Corolla (2022)</b>
                    <p className="iv-gray">استبدال إطارات + موازنة هيدروليكية</p>
                  </td>
                  <td>12/05/2026</td>
                  <td><small className="iv-status">● تم التسليم / مسددة</small></td>
                  <td><b>₪116</b></td>
                  <td>
                    <button className="iv-small-btn dark">👁 معاينة</button>
                    <button className="iv-small-btn">عرض البنود</button>
                  </td>
                </tr>

                <tr>
                  <td className="iv-num">#NX-1019</td>
                  <td>
                    <b>Toyota Corolla (2022)</b>
                    <p className="iv-gray">فحص فرامل شامل + تبديل سائل هيدروليك DOT4</p>
                  </td>
                  <td>04/04/2026</td>
                  <td><small className="iv-status">● تم التسليم / مسددة</small></td>
                  <td><b>₪150</b></td>
                  <td>
                    <button className="iv-small-btn dark">👁 معاينة</button>
                    <button className="iv-small-btn">عرض البنود</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. معاينة حساب فاضي */}
        <section className="iv-blue iv-preview">
          <div className="iv-row">
            <h2>معاينة حالة الحساب الأخرى</h2>
            <small className="iv-gray">حالة توضيحية</small>
          </div>
          <p className="iv-gray" style={{ marginTop: "12px" }}>
            كيف تظهر واجهة الفواتير عند إنشاء حساب جديد لمركبة إضافية قبل إصدار الفواتير:
          </p>

          <div className="iv-empty">
            <div className="iv-icon" style={{ margin: "0 auto" }}>📦</div>
            <h3>لا توجد فواتير سابقة لهذا الحساب</h3>
            <p className="iv-gray">سيتم إدراج تقارير الصيانة والمدفوعات آلياً فور إدخال المركبة لمنصات الفحص واعتماد مهندس الورشة.</p>
            <a href="/dashboard">حجز موعد صيانة جديد ←</a>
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