"use client";

import { Fragment, useState, useEffect } from "react";
import "./invoices.css";
import type { Car, MaintenanceRequest } from "../types";
import { servicePrices, statusList } from "../services";
import SiteNav from "../components/SiteNav";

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
  paid: boolean;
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
  const [userName, setUserName] = useState("");
  const [userRole, setUserRole] = useState("");
  const [ready, setReady] = useState(false);

  // قراءة البيانات من المتصفح + التحقق من تسجيل الدخول
  useEffect(() => {
    const role = localStorage.getItem("tf-role") || "";
    if (role !== "عميل" && role !== "مديرة النظام") {
      window.location.href = "/login";
      return;
    }

    setUserName(localStorage.getItem("tf-name") || "");
    setUserRole(role);

    const savedCars = localStorage.getItem("cars");
    const savedRequests = localStorage.getItem("requests");

    if (savedCars) setCars(JSON.parse(savedCars));
    if (savedRequests) setRequests(JSON.parse(savedRequests));
    setReady(true);
  }, []);

  // العميل يشوف سياراته وطلباته فقط، والمديرة تشوف الكل
  let visibleCars = cars;
  let visibleRequests = requests;
  if (userRole === "عميل") {
    visibleCars = cars.filter((car) => (car.owner || "أحمد منصور") === userName);
    visibleRequests = requests.filter(
      (request) => (request.owner || "أحمد منصور") === userName
    );
  }
  if (!ready || userRole === "") {
    visibleCars = [];
    visibleRequests = [];
  }

  // ===== نحول الطلبات المسلّمة إلى فواتير =====
  const deliveredStatus = statusList[statusList.length - 1]; // "تم التسليم"

  const invoices: Invoice[] = visibleRequests
    .filter((request) => request.status === deliveredStatus)
    .map((request) => {
      const car = visibleCars.find((c) => c.id === request.carId);

      return {
        id: request.id,
        number: "#NX-" + String(request.id).slice(-4),
        carName: car ? car.brand + " " + car.model + " (" + car.year + ")" : "مركبة محذوفة",
        plate: car ? car.plate : "-",
        service: request.service,
        date: formatDate(request.date),
        description: request.description,
        total: servicePrices[request.service] ?? 0,
        paid: request.paid === true,
      };
    });

  // ===== الإحصائيات =====
  const totalSpent = invoices.reduce((sum, invoice) => sum + invoice.total, 0);
  const paidInvoices = invoices.filter((invoice) => invoice.paid);
  const paidCount = paidInvoices.length;
  const paidTotal = paidInvoices.reduce((sum, invoice) => sum + invoice.total, 0);
  const paidPercent =
    invoices.length > 0 ? Math.round((paidCount / invoices.length) * 100) : 0;

  const previewInvoice = invoices.find((invoice) => invoice.id === previewId);
  const selected = previewInvoice || invoices[0]; // لزر "الفاتورة المحددة"

  // فتح وإغلاق بنود الفاتورة
  function toggleItems(id: number) {
    setOpenId(openId === id ? null : id);
  }

  // تأكيد السداد أو إلغاؤه (للمديرة فقط)
  function togglePaid(id: number) {
    if (userRole !== "مديرة النظام") return;

    const updated = requests.map((request) =>
      request.id === id ? { ...request, paid: !request.paid } : request
    );
    setRequests(updated);
    localStorage.setItem("requests", JSON.stringify(updated));
  }

  // الطباعة
  function printPage() {
    window.print();
  }

  return (
    <>
      <SiteNav active="invoices" />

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
            <p className="iv-ok">{paidCount} <small>من أصل {invoices.length} ({paidPercent}%)</small></p>
            <small className="iv-ok">✓ إجمالي المسدد: ₪{paidTotal}</small>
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
                    <Fragment key={invoice.id}>
                      <tr>
                        <td className="iv-num">{invoice.number}</td>
                        <td>
                          <b>{invoice.carName}</b>
                          <p className="iv-gray">{invoice.service}</p>
                        </td>
                        <td>{invoice.date}</td>
                        <td>
                          <small
                            className={invoice.paid ? "iv-status" : "iv-status iv-unpaid"}
                          >
                            {invoice.paid
                              ? "● تم التسليم / مسددة"
                              : "● تم التسليم / مستحقة"}
                          </small>
                        </td>
                        <td><b>₪{invoice.total}</b></td>
                        <td>
                          <button className="iv-small-btn dark" onClick={() => setPreviewId(invoice.id)}>
                            👁 معاينة
                          </button>
                          <button className="iv-small-btn" onClick={() => toggleItems(invoice.id)}>
                            عرض البنود
                          </button>
                          {userRole === "مديرة النظام" && (
                            <button className="iv-small-btn" onClick={() => togglePaid(invoice.id)}>
                              {invoice.paid ? "↩ إلغاء السداد" : "✓ تأكيد السداد"}
                            </button>
                          )}
                        </td>
                      </tr>

                      {/* البنود: بتظهر لما نضغط "عرض البنود" */}
                      {openId === invoice.id && (
                        <tr>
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
                    </Fragment>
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

            <p className="iv-gray">
              حالة التسوية: <b>{previewInvoice.paid ? "مسددة" : "مستحقة (غير مسددة)"}</b>
            </p>

            <div className="iv-buttons">
              <button className="iv-btn orange" onClick={printPage}>🖨 طباعة الفاتورة</button>
              {userRole === "مديرة النظام" && (
                <button className="iv-btn" onClick={() => togglePaid(previewInvoice.id)}>
                  {previewInvoice.paid ? "↩ إلغاء السداد" : "✓ تأكيد السداد"}
                </button>
              )}
            </div>
          </section>
        )}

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
