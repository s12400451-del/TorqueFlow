"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";
import type { Car, MaintenanceRequest } from "@/types";
import { statusList } from "../services";

type Customer = {
  id: string;
  name: string;
  car: string;
  cars: number;
  orders: number;
  activeOrders: number;
  lastVisit: string;
};

function formatDate(date: string) {
  const parts = date.split("-");
  if (parts.length !== 3) return date;
  return parts[2] + "/" + parts[1] + "/" + parts[0];
}

function ownerName(item: { owner?: string }) {
  return item.owner || "أحمد منصور";
}

function CustomersPage() {
  const router = useRouter();
  const [cars, setCars] = useState<Car[]>([]);
  const [requests, setRequests] = useState<MaintenanceRequest[]>([]);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("");

  const loadData = useCallback(() => {
    const savedCars = window.localStorage.getItem("cars");
    const savedRequests = window.localStorage.getItem("requests");
    setCars(savedCars ? JSON.parse(savedCars) : []);
    setRequests(savedRequests ? JSON.parse(savedRequests) : []);
  }, []);

  useEffect(() => {
    const role = window.localStorage.getItem("tf-role");
    if (role === "عميل") {
      router.replace("/dashboard");
      return;
    }
    if (role !== "مديرة النظام") {
      router.replace("/login");
      return;
    }

    const frame = requestAnimationFrame(loadData);
    window.addEventListener("storage", loadData);
    window.addEventListener("tf-storage-change", loadData);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("storage", loadData);
      window.removeEventListener("tf-storage-change", loadData);
    };
  }, [loadData, router]);

  const names = Array.from(
    new Set([
      ...cars.map((car) => ownerName(car)),
      ...requests.map((request) => ownerName(request)),
    ]),
  ).filter((name) => name.trim() !== "");

  const customers: Customer[] = names.map((name, index) => {
    const ownCars = cars.filter((car) => ownerName(car) === name);
    const ownRequests = requests.filter(
      (request) => ownerName(request) === name,
    );
    const dates = ownRequests
      .map((request) => request.date)
      .filter((date) => date !== "")
      .sort();
    const lastDate = dates[dates.length - 1];
    const deliveredStatus = statusList[statusList.length - 1];

    return {
      id: String(index + 1).padStart(4, "0"),
      name,
      car:
        ownCars.length > 0
          ? `${ownCars[0].brand} ${ownCars[0].model} (${ownCars[0].year})`
          : "لا توجد سيارات",
      cars: ownCars.length,
      orders: ownRequests.length,
      activeOrders: ownRequests.filter(
        (request) => request.status !== deliveredStatus,
      ).length,
      lastVisit: lastDate ? formatDate(lastDate) : "—",
    };
  });

  const deliveredStatus = statusList[statusList.length - 1];
  const activeOrdersTotal = requests.filter(
    (request) => request.status !== deliveredStatus,
  ).length;

  const filteredCustomers = customers.filter((customer) => {
    const text = query.trim();
    if (text === "") return true;
    return (
      customer.name.indexOf(text) !== -1 ||
      customer.car.indexOf(text) !== -1
    );
  });

  const selected =
    filteredCustomers.find((customer) => customer.id === selectedId) ??
    filteredCustomers[0] ??
    null;

  return (
    <>
      <SiteNav active="customers" />

      <main className="page-wrap">
        <p className="step-hint">
          متابعة العملاء المسجلين وسياراتهم وطلبات الصيانة الخاصة بهم.
        </p>
        <section className="page-head panel">
          <div>
            <p className="eyebrow">
              وحدة السجلات التشغيلية - نظام الفحص الإلكتروني
            </p>
            <h1>دليل عملاء مركز خدمات السيارات وسجلات المركبات</h1>
            <p className="page-sub">
              قاعدة البيانات التشغيلية ومتابعة سيارات العملاء وطلباتهم.
            </p>
          </div>

          <div className="mini-stats">
            <div className="mini-stat">
              <small>إجمالي العملاء</small>
              <strong>{customers.length}</strong>
              <span>عميل</span>
            </div>
            <div className="mini-stat">
              <small>مركبات مسجلة</small>
              <strong>{cars.length}</strong>
              <span>مركبة</span>
            </div>
            <div className="mini-stat">
              <small>طلبات جارية</small>
              <strong className="accent">{activeOrdersTotal}</strong>
              <span>طلب</span>
            </div>
          </div>
        </section>

        <div className="search-bar panel">
          <input
            className="search-input"
            type="text"
            placeholder="ابحث بالاسم أو المركبة..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        <div className="cust-grid">
          <div className="panel table-panel">
            <div className="table-head">
              <h2>جدول السجلات المعتمدة</h2>
              <span className="muted">
                عرض {filteredCustomers.length} من أصل {customers.length} سجل
              </span>
            </div>

            <div className="table-wrap">
              <table className="data cust-table">
                <thead>
                  <tr>
                    <th>اسم العميل</th>
                    <th>المركبات المسجلة</th>
                    <th>الطلبات</th>
                    <th>طلبات جارية</th>
                    <th>إجراءات</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredCustomers.map((customer) => (
                    <tr
                      key={customer.id}
                      className={
                        customer.id === selected?.id ? "selected-row" : ""
                      }
                      onClick={() => setSelectedId(customer.id)}
                    >
                      <td>
                        <div className="cust-cell">
                          <span className="avatar-sm">
                            {customer.name[0]}
                          </span>
                          <span>
                            <span className="cust-name">{customer.name}</span>
                            <span className="cust-sub">ملف نشط</span>
                          </span>
                        </div>
                      </td>
                      <td>
                        <span className="car-name">{customer.car}</span>
                        <span className="car-sub">
                          {customer.cars} سيارات
                        </span>
                      </td>
                      <td>
                        <strong className="accent">{customer.orders}</strong>{" "}
                        طلبات
                      </td>
                      <td>
                        <strong>{customer.activeOrders}</strong> طلب
                      </td>
                      <td>
                        <div className="action-cell">
                          <button
                            type="button"
                            className="file-btn"
                            onClick={() => setSelectedId(customer.id)}
                          >
                            الملف
                          </button>
                          <Link href="/invoices" className="mini-btn">
                            🧾
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {filteredCustomers.length === 0 && (
                    <tr>
                      <td colSpan={5} className="empty-cell">
                        {customers.length === 0
                          ? "لا يوجد عملاء مسجلون بعد"
                          : "لا توجد نتائج مطابقة للبحث"}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="table-foot">
              <span className="muted">
                إجمالي السجلات المعروضة: {filteredCustomers.length}
              </span>
            </div>
          </div>

          {selected !== null && (
            <aside className="panel profile-card">
              <div className="profile-top">
                <div className="profile-head">
                  <span className="profile-badge">🛡️ عميل مسجل</span>
                  <span className="profile-id">م {selected.id}</span>
                </div>

                <div className="profile-name-row">
                  <div>
                    <h2>{selected.name}</h2>
                    <p className="profile-phone">
                      🚘 {selected.cars} سيارة مسجلة
                    </p>
                  </div>
                  <span className="profile-avatar">
                    {selected.name[0]}
                  </span>
                </div>
              </div>

              <div className="profile-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/customer-car.jpg" alt={selected.car} />
                <span className="photo-label">{selected.car}</span>
              </div>

              <div className="profile-stats">
                <div>
                  <span>آخر طلب مسجل</span>
                  <strong>{selected.lastVisit}</strong>
                </div>
                <div>
                  <span>إجمالي الطلبات</span>
                  <strong>{selected.orders} طلب</strong>
                </div>
              </div>

              <div className="profile-actions">
                <Link href="/invoices" className="btn-outline">
                  🧾 سجل الفواتير
                </Link>
                <Link href="/dashboard/board" className="btn-red">
                  🛠 تدفق الصيانة
                </Link>
              </div>
            </aside>
          )}

          {selected === null && (
            <aside className="panel side-card">
              <div className="side-head">
                <h2>سجل العملاء</h2>
              </div>
              <div className="empty-box">
                <div className="empty-icon">📋</div>
                <h3>
                  {customers.length === 0
                    ? "لا يوجد عملاء مسجلون بعد"
                    : "لا توجد نتائج مطابقة"}
                </h3>
                <p className="muted">
                  {customers.length === 0
                    ? "سيظهر هنا كل عميل يضيف سيارة أو يرسل طلب صيانة."
                    : "جرّب تعديل كلمة البحث بالاسم أو المركبة."}
                </p>
              </div>
            </aside>
          )}
        </div>
      </main>

      <SiteFooter />
    </>
  );
}

export default CustomersPage;
