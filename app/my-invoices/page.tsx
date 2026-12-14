"use client";

import { Fragment, useEffect, useState } from "react";
import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";

type Invoice = {
  id: string;
  car: string;
  service: string;
  customer: string;
  date: string;
  status: "due" | "paid";
  total: number;
};

const invoices: Invoice[] = [
  {
    id: "NX-10438",
    car: "Toyota Corolla (2022)",
    service: "استبدال إطارات + موازنة هيدروليكية",
    customer: "أحمد منصور",
    date: "12/05/2026",
    status: "due",
    total: 116,
  },
  {
    id: "NX-10199",
    car: "Toyota Corolla (2022)",
    service: "فحص فرامل شامل + تبديل سائل هيدروليك DOT4",
    customer: "أحمد منصور",
    date: "04/04/2026",
    status: "paid",
    total: 150,
  },
];

function InvoicesPage() {
  const [tab, setTab] = useState("all");
  const [openId, setOpenId] = useState("");
  const [userName, setUserName] = useState("");
  const [userRole, setUserRole] = useState("غير مسجل");

  useEffect(() => {
    const name = window.localStorage.getItem("tf-name");
    const role = window.localStorage.getItem("tf-role");
    if (role !== "عميل" && role !== "مديرة النظام") {
      window.location.href = "/login";
      return;
    }
    setUserName(name || "");
    setUserRole(role);
  }, []);

  let myInvoices: Invoice[] = [];
  if (userRole === "عميل") {
    myInvoices = invoices.filter((invoice) => invoice.customer === userName);
  } else if (userRole === "مديرة النظام") {
    myInvoices = invoices;
  }

  let totalAmount = 0;
  let dueCount = 0;
  for (const invoice of myInvoices) {
    totalAmount = totalAmount + invoice.total;
    if (invoice.status === "due") {
      dueCount = dueCount + 1;
    }
  }

  const visibleInvoices = myInvoices.filter((invoice) => {
    if (tab === "due") {
      return invoice.status === "due";
    }
    return true;
  });

  return (
    <>
      <SiteNav active="my-invoices" />

      <main className="page-wrap">
        <section className="page-head panel">
          <div>
            <p className="eyebrow">بوابة الحسابات المعتمدة</p>
            <h1>سجل الفواتير والمدفوعات</h1>
            <p className="page-sub">
              مراجعة المعاملات الجارية، تفاصيل فحص السيارات، وتنزيل الإيصالات
              الرقمية المعتمدة.
            </p>
          </div>

          <div className="head-pills">
            <button
              type="button"
              className={tab === "all" ? "pill active" : "pill"}
              onClick={() => setTab("all")}
            >
              {userRole === "عميل" ? "🧾 فواتيري" : "🧾 سجل الفواتير العام"}
            </button>
            <button
              type="button"
              className={tab === "due" ? "pill active" : "pill"}
              onClick={() => setTab("due")}
            >
              ⏷ الفواتير المستحقة ({dueCount})
            </button>
          </div>
        </section>

        <div className="stat-cards">
          <div className="stat-box-lg panel">
            <div>
              <span className="stat-label">إجمالي المدفوعات المالية</span>
              <p className="big-num">
                {totalAmount} <span className="unit">₪</span>
              </p>
              <p className="stat-foot">
                <span className="ok">✓</span> شامل ضريبة القيمة المضافة والفحص
                الدوري
              </p>
            </div>
            <span className="stat-icon">💳</span>
          </div>

          <div className="stat-box-lg panel">
            <div>
              <span className="stat-label">عدد الفواتير والمطالبات</span>
              <p className="big-num">{myInvoices.length}</p>
              <p className="stat-foot">أمر صيانة مصدق</p>
            </div>
            <span className="stat-icon">⚙️</span>
          </div>

          <div className="stat-box-lg panel">
            <div>
              <span className="stat-label">الرصيد المتبقي</span>
              <p className="big-num">
                {dueCount}{" "}
                <span className="unit">من أصل {myInvoices.length} فاتورة</span>
              </p>
              <p className="stat-foot">
                {dueCount === 0 ? (
                  <>
                    <span className="ok">✓</span> لا توجد رسوم مستحقة أو غير
                    مضمونة
                  </>
                ) : (
                  "فواتير بانتظار السداد"
                )}
              </p>
            </div>
            <span className="stat-icon">🛡️</span>
          </div>
        </div>

        <div className="inv-grid">
          <div className="panel table-panel">
            <div className="table-head">
              <h2>أوامر الصيانة والسجلات المالية</h2>
              <span className="muted">
                <span className="ok">●</span> 100% الفواتير تشمل ضريبة القيمة
                المضافة
              </span>
            </div>

            <div className="table-wrap">
              <table className="data">
                <thead>
                  <tr>
                    <th>رقم الطلب</th>
                    <th>السيارة والخدمة المقدمة</th>
                    <th>تاريخ الإغلاق</th>
                    <th>حالة الفوترة</th>
                    <th>الإجمالي المصروف</th>
                    <th>الإجراءات</th>
                  </tr>
                </thead>

                <tbody>
                  {visibleInvoices.map((invoice) => (
                    <Fragment key={invoice.id}>
                      <tr>
                        <td>
                          <span className="order-id">{invoice.id}</span>
                        </td>
                        <td>
                          <span className="car-name">{invoice.car}</span>
                          <span className="car-sub">{invoice.service}</span>
                        </td>
                        <td>{invoice.date}</td>
                        <td>
                          <span
                            className={
                              invoice.status === "due"
                                ? "status-due"
                                : "status-ok"
                            }
                          >
                            ✓ تم التسليم /{" "}
                            {invoice.status === "due" ? "مستحقة" : "مدفوعة"}
                          </span>
                        </td>
                        <td>
                          <span className="money">{invoice.total} ₪</span>
                        </td>
                        <td>
                          <div className="action-cell">
                            <button
                              type="button"
                              className="mini-btn red"
                              onClick={() =>
                                setOpenId(openId === invoice.id ? "" : invoice.id)
                              }
                            >
                              {openId === invoice.id
                                ? "إخفاء الفاتورة"
                                : "عرض الفاتورة"}
                            </button>
                            <button type="button" className="mini-btn">
                              طباعة
                            </button>
                          </div>
                        </td>
                      </tr>

                      {openId === invoice.id && (
                        <tr className="detail-row">
                          <td colSpan={6}>
                            <strong>فاتورة رقم {invoice.id}</strong> — إجمالي{" "}
                            {invoice.total} ₪ شامل ضريبة القيمة المضافة. الحالة:{" "}
                            {invoice.status === "due"
                              ? "بانتظار السداد"
                              : "مدفوعة بالكامل"}
                            . تم إصدارها في {invoice.date} ويمكن تنزيلها أو
                            طباعتها من مركز TorqueFlow.
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <aside className="panel side-card">
            <div className="side-head">
              <h2>ملخص الحساب</h2>
              <span className="soft-badge">
                {userRole === "عميل" ? "ملفي" : "المدير"}
              </span>
            </div>

            {myInvoices.length === 0 ? (
              <div className="empty-box">
                <div className="empty-icon">📋</div>
                <h3>لا توجد فواتير سابقة لهذا الحساب</h3>
                <p className="muted">
                  سيتم إدراج تقارير الصيانة والفواتير تلقائياً عند إدخال البطاقة
                  لغرض الفحص من مهندس الورشة.
                </p>
                <a href="/customers" className="red-text">
                  + فتح بوابة صيانة جديدة
                </a>
              </div>
            ) : (
              <>
                <p className="muted">عدد الفواتير: {myInvoices.length}</p>
                <p className="muted">فواتير مستحقة: {dueCount}</p>
                <p className="muted">
                  فواتير مدفوعة: {myInvoices.length - dueCount}
                </p>
                <a href="/customers" className="red-text">
                  عرض ملف العميل ←
                </a>
              </>
            )}
          </aside>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}

export default InvoicesPage;
