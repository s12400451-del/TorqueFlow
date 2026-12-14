"use client";

import { useState, useEffect } from "react";
import "./invoices.css";
import type { Car, MaintenanceRequest } from "../types";
import { servicePrices, statusList } from "../services";

// شكل بيانات الفاتورة
type Invoice = {
  id: number;
  number: string;
  carName: string;
  plate: string;
  service: string;
  date: string;
  description: string;
  total: number;
};

// تحويل 2026-12-12 إلى 12/12/2026
function formatDate(date: string) {
  const parts = date.split("-");
  if (parts.length !== 3) return date;
  return parts[2] + "/" + parts[1] + "/" + parts[0];
}

export default function InvoicesPage() {
  // ===== البيانات =====
  const [cars, setCars] = useState<Car[]>([]);
  const [requests, setRequests] = useState<MaintenanceRequest[]>([]);
  const [previewId, setPreviewId] = useState<number | null>(null); // الفاتورة المعروضة بالتفصيل
  const [openId, setOpenId] = useState<number | null>(null); // الفاتورة اللي بنودها مفتوحة

  // قراءة البيانات من المتصفح
  useEffect(() => {
    const savedCars = localStorage.getItem("cars");
    const savedRequests = localStorage.getItem("requests");

    if (savedCars) setCars(JSON.parse(savedCars));
    if (savedRequests) setRequests(JSON.parse(savedRequests));
  }, []);

  // ===== نحول الطلبات المسلّمة إلى فواتير =====
  const deliveredStatus = statusList[statusList.length - 1]; // "تم التسليم"

  const invoices: Invoice[] = requests
    .filter((request) => request.status === deliveredStatus)
    .map((request) => {
      const car = cars.find((c) => c.id === request.carId);

      return {
        id: request.id,
        number: "#NX-" + String(request.id).slice(-4),
        carName: car ? car.brand + " " + car.model + " (" + car.year + ")" : "مركبة محذوفة",
        plate: car ? car.plate : "-",
        service: request.service,
        date: formatDate(request.date),
        description: request.description,
        total: servicePrices[request.service] ?? 0,
      };
    });

  // ===== الإحصائيات =====
  const totalSpent = invoices.reduce((sum, invoice) => sum + invoice.total, 0);
  const paidPercent = requests.length > 0 ? Math.round((invoices.length / requests.length) * 100) : 0;

  const previewInvoice = invoices.find((invoice) => invoice.id === previewId);
  const selected = previewInvoice || invoices[0]; // لزر "الفاتورة المحددة"

  // فتح وإغلاق بنود الفاتورة
  function toggleItems(id: number) {
    setOpenId(openId === id ? null : id);
  }

  // الطباعة
  function printPage() {
    window.print();
  }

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
            <button className="iv-btn" onClick={printPage}>🖨 طباعة السجل العام</button>
            {selected && (
              <button className="iv-btn orange" onClick={() => setPreviewId(selected.id)}>
                ✓ الفاتورة المحددة ({selected.number})
              </button>
            )}
          </div>
        </section>

        {/* 2. الإحصائيات */}
        <section className="iv-stats">
          <div className="iv-stat">
            <div className="iv-row">
              <small>إجمالي المصروفات الصافية</small>
              <div className="iv-icon">👛</div>
            </div>
            <p>₪{totalSpent}</p>
            <small className="iv-ok">✓ شامل ضريبة القيمة المضافة والفحص الدوري</small>
          </div>

          <div className="iv-stat">
            <div className="iv-row">
              <small>عدد المعاملات والفواتير</small>
              <div className="iv-icon">◈</div>
            </div>
            <p>{invoices.length} <small>أمر صيانة مصدق</small></p>
            <small>تحديث مباشر من ورشة TorqueFlow</small>
          </div>

          <div className="iv-stat">
            <div className="iv-row">
              <small>الفواتير المسددة بالكامل</small>
              <div className="iv-icon">✔</div>
            </div>
            <p className="iv-ok">{invoices.length} <small>من أصل {requests.length} ({paidPercent}%)</small></p>
            <small className="iv-ok">✓ الطلبات غير المسلّمة لسا ما صدرت فواتيرها</small>
          </div>
        </section>

        {/* 3. الجدول */}
        <section className="iv-blue">
          <div className="iv-row">
            <h2>🧾 أوامر الصيانة والسجلات المالية</h2>
            <small className="iv-green">● كافة الفواتير تحمل شهادة ضمان هندسي 6 أشهر</small>
          </div>

          {invoices.length === 0 && (
            <div className="iv-empty-row">
              <h3>ما في فواتير لسا</h3>
              <p className="iv-gray">
                بتظهر الفاتورة لما يوصل طلب الصيانة لمرحلة "تم التسليم" من صفحة تتبع الصيانة.
              </p>
              <a href="/tracking">الذهاب لتتبع الصيانة ←</a>
            </div>
          )}

          {invoices.length > 0 && (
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
                  {invoices.map((invoice) => (
                    <>
                      <tr key={invoice.id}>
                        <td className="iv-num">{invoice.number}</td>
                        <td>
                          <b>{invoice.carName}</b>
                          <p className="iv-gray">{invoice.service}</p>
                        </td>
                        <td>{invoice.date}</td>
                        <td><small className="iv-status">● تم التسليم / مسددة</small></td>
                        <td><b>₪{invoice.total}</b></td>
                        <td>
                          <button className="iv-small-btn dark" onClick={() => setPreviewId(invoice.id)}>
                            👁 معاينة
                          </button>
                          <button className="iv-small-btn" onClick={() => toggleItems(invoice.id)}>
                            عرض البنود
                          </button>
                        </td>
                      </tr>

                      {/* البنود: بتظهر لما نضغط "عرض البنود" */}
                      {openId === invoice.id && (
                        <tr key={invoice.id + "-items"}>
                          <td colSpan={6} className="iv-items">
                            <div className="iv-item-line">
                              <p>{invoice.service}</p>
                              <b>₪{invoice.total}</b>
                            </div>
                            <div className="iv-item-line">
                              <p>فحص سلامة عام مجاني</p>
                              <b>₪0</b>
                            </div>
                          </td>
                        </tr>
                      )}
                    </>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* تفاصيل الفاتورة: بتظهر لما نضغط "معاينة" */}
        {previewInvoice && (
          <section className="iv-box iv-details">
            <div className="iv-row">
              <h2>فاتورة {previewInvoice.number}</h2>
              <b className="iv-close" onClick={() => setPreviewId(null)}>✕</b>
            </div>

            <div className="iv-detail-grid">
              <div>
                <small className="iv-gray">المركبة</small>
                <p><b>{previewInvoice.carName}</b></p>
              </div>
              <div>
                <small className="iv-gray">رقم اللوحة</small>
                <p><b>{previewInvoice.plate}</b></p>
              </div>
              <div>
                <small className="iv-gray">تاريخ الإغلاق</small>
                <p><b>{previewInvoice.date}</b></p>
              </div>
              <div>
                <small className="iv-gray">الخدمة المنفذة</small>
                <p><b>{previewInvoice.service}</b></p>
              </div>
            </div>

            {previewInvoice.description && (
              <p className="iv-gray">ملاحظات العميل: {previewInvoice.description}</p>
            )}

            <div className="iv-item-line">
              <p>{previewInvoice.service}</p>
              <b>₪{previewInvoice.total}</b>
            </div>
            <div className="iv-item-line">
              <p>فحص سلامة عام مجاني</p>
              <b>₪0</b>
            </div>
            <div className="iv-item-line iv-total">
              <p>الإجمالي الصافي</p>
              <b>₪{previewInvoice.total}</b>
            </div>

            <button className="iv-btn orange" onClick={printPage}>🖨 طباعة الفاتورة</button>
          </section>
        )}

        {/* 4. معاينة حساب فاضي (حالة توضيحية) */}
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
