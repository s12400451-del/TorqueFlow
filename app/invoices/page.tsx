"use client";

import { Fragment, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import "./invoices.css";
import type { Car, MaintenanceRequest } from "@/types";
import { useStoredValue } from "@/hooks/useStoredValue";
import { apiFetch } from "@/lib/api";
import { servicePrices, statusList } from "../services";
import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";

// Invoice record shape
type Invoice = {
  id: number;
  number: string;
  customer: string;
  carName: string;
  plate: string;
  service: string;
  date: string;
  description: string;
  total: number;
  paid: boolean;
};

// Convert 2026-12-12 to 12/12/2026
function formatDate(date: string) {
  const parts = date.split("-");
  if (parts.length !== 3) return date;
  return parts[2] + "/" + parts[1] + "/" + parts[0];
}

export default function InvoicesPage() {
  const router = useRouter();
  // ===== Data =====
  const [cars, setCars] = useState<Car[]>([]);
  const [requests, setRequests] = useState<MaintenanceRequest[]>([]);
  const [previewId, setPreviewId] = useState<number | null>(null); // Invoice shown in detail
  const [openId, setOpenId] = useState<number | null>(null); // Invoice with expanded line items
  const storedName = useStoredValue("tf-name");
  const storedRole = useStoredValue("tf-role");
  const userName = storedName ?? "";
  const userRole = storedRole ?? "";
  const [ready, setReady] = useState(false);

  // Load data and verify authentication
  useEffect(() => {
    const role = localStorage.getItem("tf-role") || "";
    if (role !== "عميل" && role !== "مديرة النظام") {
      router.replace("/login");
      return;
    }

    let ignore = false;

    Promise.all([
      apiFetch<Car[]>("/api/cars"),
      apiFetch<MaintenanceRequest[]>("/api/requests"),
    ])
      .then(([carsData, requestsData]) => {
        if (ignore) return;
        setCars(carsData);
        setRequests(requestsData);
        setReady(true);
      })
      .catch(() => {
        if (ignore) return;
        setCars([]);
        setRequests([]);
        setReady(true);
      });

    return () => {
      ignore = true;
    };
  }, [router]);

  // Customers see only their own cars and requests; managers see everything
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

  // ===== Turn delivered requests into invoices =====
  const deliveredStatus = statusList[statusList.length - 1]; // Delivered status label

  const invoices: Invoice[] = visibleRequests
    .filter((request) => request.status === deliveredStatus)
    .map((request) => {
      const car = visibleCars.find((c) => c.id === request.carId);

      return {
        id: request.id,
        number: "#NX-" + String(request.id).padStart(4, "0"),
        customer: request.owner || "أحمد منصور",
        carName: car ? car.brand + " " + car.model + " (" + car.year + ")" : "مركبة محذوفة",
        plate: car ? car.plate : "-",
        service: request.service,
        date: formatDate(request.date),
        description: request.description,
        total: servicePrices[request.service] ?? 0,
        paid: request.paid === true,
      };
    });

  // ===== Statistics =====
  const totalSpent = invoices.reduce((sum, invoice) => sum + invoice.total, 0);
  const paidInvoices = invoices.filter((invoice) => invoice.paid);
  const paidCount = paidInvoices.length;
  const paidTotal = paidInvoices.reduce((sum, invoice) => sum + invoice.total, 0);
  const paidPercent =
    invoices.length > 0 ? Math.round((paidCount / invoices.length) * 100) : 0;

  const previewInvoice = invoices.find((invoice) => invoice.id === previewId);
  const selected = previewInvoice || invoices[0]; // Target for the "selected invoice" button

  // Toggle invoice line items
  function toggleItems(id: number) {
    setOpenId(openId === id ? null : id);
  }

  // Confirm or cancel payment (manager only)
  async function togglePaid(id: number) {
    if (userRole !== "مديرة النظام") return;

    const target = requests.find((request) => request.id === id);
    if (!target) return;

    try {
      const updated = await apiFetch<MaintenanceRequest>(
        `/api/requests/${id}`,
        {
          method: "PATCH",
          body: JSON.stringify({ paid: !(target.paid === true) }),
        },
      );

      setRequests((current) =>
        current.map((request) => (request.id === id ? updated : request)),
      );
    } catch {
      return;
    }
  }

  // Print
  function printPage() {
    window.print();
  }

  return (
    <>
      <SiteNav active="invoices" />

      <main className="iv-page">
        <p className="step-hint">
          {userRole === "مديرة النظام"
            ? "الخطوة 3: راجع الفواتير وأكد استلام المبالغ."
            : "الخطوة 4: تظهر فاتورتك هنا بعد تسليم المركبة، مع حالة الدفع."}
        </p>

        {/* 1. Heading */}
        <section className="iv-box iv-row iv-header">
          <div>
            <p className="tag">📄 بوابة الحسابات المعتمدة</p>
            <h1>سجل الفواتير والمدفوعات</h1>
            <p className="iv-gray">مراجعة المعاملات الدورية، تفاصيل قطع الغيار الأصلية، وتنزيل الإيصالات المالية المعتمدة.</p>
          </div>

          <div className="iv-buttons">
            <button className="iv-btn" onClick={printPage}>🖨 طباعة السجل</button>
            {selected && (
              <button className="iv-btn orange" onClick={() => setPreviewId(selected.id)}>
                ✓ الفاتورة المحددة ({selected.number})
              </button>
            )}
          </div>
        </section>

        {/* 2. Statistics */}
        <section className="iv-stats">
          <div className="iv-stat">
            <div className="iv-row">
              <small>
                {userRole === "مديرة النظام"
                  ? "إجمالي الإيرادات المسجلة"
                  : "إجمالي المصروفات الصافية"}
              </small>
              <div className="iv-icon">👛</div>
            </div>
            <p>₪{totalSpent}</p>
            <small className="iv-ok">✓ مجموع قيمة الفواتير الصادرة</small>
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

        {/* 3. Table */}
        <section className="iv-blue">
          <div className="iv-row">
            <h2>🧾 أوامر الصيانة والسجلات المالية</h2>
            <small className="iv-green">● كافة الفواتير تحمل شهادة ضمان هندسي 6 أشهر</small>
          </div>

          {invoices.length === 0 && (
            <div className="iv-empty-row">
              <h3>ما في فواتير لسا</h3>
              <p className="iv-gray">
                بتظهر الفاتورة لما يوصل طلب الصيانة لمرحلة &quot;تم التسليم&quot;.
              </p>
              <Link
                href={
                  userRole === "مديرة النظام"
                    ? "/dashboard/board"
                    : "/tracking"
                }
              >
                {userRole === "مديرة النظام"
                  ? "الذهاب لتدفق الصيانة ←"
                  : "الذهاب لتتبع الصيانة ←"}
              </Link>
            </div>
          )}

          {invoices.length > 0 && (
            <div className="iv-table-wrap">
              <table className="iv-table">
                <thead>
                  <tr>
                    <th>رقم الطلب</th>
                    {userRole === "مديرة النظام" && <th>العميل</th>}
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
                        <td className="iv-num">
                          <bdi dir="ltr">{invoice.number}</bdi>
                        </td>
                        {userRole === "مديرة النظام" && (
                          <td>{invoice.customer}</td>
                        )}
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
                            <button className="iv-small-btn" onClick={() => { void togglePaid(invoice.id); }}>
                              {invoice.paid ? "↩ إلغاء السداد" : "✓ تأكيد السداد"}
                            </button>
                          )}
                        </td>
                      </tr>

                      {/* Line items shown after clicking "view items" */}
                      {openId === invoice.id && (
                        <tr>
                          <td
                            colSpan={userRole === "مديرة النظام" ? 7 : 6}
                            className="iv-items"
                          >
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

        {/* Invoice details shown after clicking "preview" */}
        {previewInvoice && (
          <section className="iv-box iv-details">
            <div className="iv-row">
              <h2>فاتورة {previewInvoice.number}</h2>
              <button
                type="button"
                className="iv-close"
                aria-label="إغلاق المعاينة"
                onClick={() => setPreviewId(null)}
              >
                ✕
              </button>
            </div>

            <div className="iv-detail-grid">
              {userRole === "مديرة النظام" && (
                <div>
                  <small className="iv-gray">العميل</small>
                  <p><b>{previewInvoice.customer}</b></p>
                </div>
              )}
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
                <button className="iv-btn" onClick={() => { void togglePaid(previewInvoice.id); }}>
                  {previewInvoice.paid ? "↩ إلغاء السداد" : "✓ تأكيد السداد"}
                </button>
              )}
            </div>
          </section>
        )}

      </main>

      <SiteFooter />
    </>
  );
}
