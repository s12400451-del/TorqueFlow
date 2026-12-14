"use client";

import { useEffect, useState } from "react";
import SiteNav from "../components/SiteNav";
import AdminBar from "../components/AdminBar";
import SiteFooter from "../components/SiteFooter";

type Customer = {
  id: string;
  name: string;
  phone: string;
  email: string;
  car: string;
  cars: number;
  orders: number;
  lastVisit: string;
  badge: string;
};

const customers: Customer[] = [
  {
    id: "4421",
    name: "أحمد منصور",
    phone: "0599000001",
    email: "customer@demo.com",
    car: "Toyota Corolla 2022",
    cars: 3,
    orders: 3,
    lastVisit: "14 أكتوبر 2024",
    badge: "عضو موثوق",
  },
  {
    id: "4422",
    name: "سامح الخالدي",
    phone: "0599112233",
    email: "sameh@mail.com",
    car: "Toyota Tacoma 2019",
    cars: 2,
    orders: 5,
    lastVisit: "02 أكتوبر 2024",
    badge: "ملف عميل مميز",
  },
  {
    id: "4423",
    name: "محمود الشيخ",
    phone: "0598765432",
    email: "m.alshikh@tech.ps",
    car: "Mercedes E200",
    cars: 1,
    orders: 1,
    lastVisit: "21 سبتمبر 2024",
    badge: "ملف عميل مميز",
  },
  {
    id: "4424",
    name: "ياسر الموسوي",
    phone: "0597334455",
    email: "yasser@icorp.com",
    car: "Ford F-150 Raptor",
    cars: 2,
    orders: 4,
    lastVisit: "18 سبتمبر 2024",
    badge: "عضو موثوق",
  },
  {
    id: "4425",
    name: "رامي ناصر",
    phone: "0595123987",
    email: "rami.nasser@outlook.com",
    car: "BMW 530i",
    cars: 1,
    orders: 2,
    lastVisit: "09 سبتمبر 2024",
    badge: "ملف عميل مميز",
  },
];

function CustomersPage() {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("4421");
  const [userName, setUserName] = useState("");
  const [userRole, setUserRole] = useState("غير مسجل");

  useEffect(() => {
    const name = window.localStorage.getItem("tf-name");
    const role = window.localStorage.getItem("tf-role");
    if (name !== null) {
      setUserName(name);
    }
    if (role !== null) {
      setUserRole(role);
    }
  }, []);

  const isCustomer = userRole === "عميل";

  const visibleCustomers = customers.filter((customer) => {
    if (isCustomer) {
      return customer.name === userName;
    }
    return true;
  });

  const filteredCustomers = visibleCustomers.filter((customer) => {
    const text = query.trim();
    if (text === "") {
      return true;
    }

    return (
      customer.name.indexOf(text) !== -1 ||
      customer.phone.indexOf(text) !== -1 ||
      customer.email.indexOf(text) !== -1 ||
      customer.car.indexOf(text) !== -1
    );
  });

  let selected: Customer | null = null;
  for (const customer of visibleCustomers) {
    if (customer.id === selectedId) {
      selected = customer;
    }
  }
  if (selected === null && visibleCustomers.length > 0) {
    selected = visibleCustomers[0];
  }

  return (
    <>
      <SiteNav active="customers" />
      <AdminBar active="customers" />

      <main className="page-wrap">
        <section className="page-head panel">
          <div>
            <p className="eyebrow">
              وحدة السجلات التشغيلية - نظام الفحص الإلكتروني
            </p>
            <h1>
              {isCustomer
                ? "ملفي الشخصي وسجل مركباتي"
                : "دليل عملاء مركز خدمات السيارات وسجلات المركبات"}
            </h1>
            <p className="page-sub">
              قاعدة البيانات التشغيلية، ومتابعة التاريخ الفني وجدولة الصيانة
              لخطط العملاء.
            </p>
          </div>

          {!isCustomer && (
            <div className="mini-stats">
              <div className="mini-stat">
                <small>إجمالي العملاء</small>
                <strong>124</strong>
                <span>عميل</span>
              </div>
              <div className="mini-stat">
                <small>بيانات نشطة</small>
                <strong>148</strong>
                <span>خدمة</span>
              </div>
              <div className="mini-stat">
                <small>طلبات معلقة</small>
                <strong className="accent">19</strong>
                <span>طلب</span>
              </div>
            </div>
          )}
        </section>

        <div className="search-bar panel">
          <input
            className="search-input"
            type="text"
            placeholder="ابحث بالاسم أو الهاتف أو رقم الملف أو الإيميل..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />

          <button type="button" className="ghost-pill">
            ⏱ فترة سريعة
          </button>
          <button type="button" className="ghost-pill">
            ◎ المتأخرون فقط
          </button>
          {!isCustomer && (
            <button type="button" className="btn-red">
              + إضافة عميل
            </button>
          )}
        </div>

        <div className="cust-grid">
          <div className="panel table-panel">
            <div className="table-head">
              <h2>جدول السجلات المعتمدة</h2>
              <span className="muted">
                {isCustomer
                  ? "سجلك الشخصي فقط"
                  : `عرض ${filteredCustomers.length} من أصل 124 سجل`}
              </span>
            </div>

            <div className="table-wrap">
              <table className="data cust-table">
                <thead>
                  <tr>
                    <th>اسم العميل</th>
                    <th>رقم الهاتف</th>
                    <th>البريد الإلكتروني</th>
                    <th>المركبات المسجلة</th>
                    <th>الطلبات</th>
                    <th>إجراءات</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredCustomers.map((customer) => (
                    <tr
                      key={customer.id}
                      className={
                        customer.id === selectedId ? "selected-row" : ""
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
                      <td>{customer.phone}</td>
                      <td>{customer.email}</td>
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
                        <div className="action-cell">
                          <button
                            type="button"
                            className="file-btn"
                            onClick={() => setSelectedId(customer.id)}
                          >
                            الملف
                          </button>
                          <button type="button" className="mini-btn">
                            🧾
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {filteredCustomers.length === 0 && (
                    <tr>
                      <td colSpan={6} className="empty-cell">
                        لا توجد نتائج مطابقة للبحث
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {!isCustomer && (
              <div className="table-foot">
                <span className="muted">الصفحة 1 من 29</span>
                <div className="pager">
                  <button type="button" className="pager-btn">
                    ‹
                  </button>
                  <button type="button" className="pager-btn active">
                    1
                  </button>
                  <button type="button" className="pager-btn">
                    2
                  </button>
                  <button type="button" className="pager-btn">
                    3
                  </button>
                  <button type="button" className="pager-btn">
                    ›
                  </button>
                </div>
              </div>
            )}
          </div>

          {selected !== null && (
            <aside className="panel profile-card">
              <div className="profile-top">
                <div className="profile-head">
                  <span className="profile-badge">🛡️ {selected.badge}</span>
                  <span className="profile-id">م {selected.id}</span>
                </div>

                <div className="profile-name-row">
                  <div>
                    <h2>{selected.name}</h2>
                    <p className="profile-phone">📞 {selected.phone}</p>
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
                  <span>آخر زيارة مسجلة</span>
                  <strong>{selected.lastVisit}</strong>
                </div>
                <div>
                  <span>إجمالي الزيارات</span>
                  <strong>{selected.orders} أوامر شغل</strong>
                </div>
              </div>

              <div className="profile-progress">
                <div className="progress-head">
                  <span>معدل رضا العميل وتفاعله مع الفريق</span>
                  <strong>96%</strong>
                </div>
                <div className="progress">
                  <span style={{ width: "96%" }}></span>
                </div>
              </div>

              <div className="profile-actions">
                <a href="/invoices" className="btn-outline">
                  🧾 سجل الفواتير
                </a>
                <a
                  href={isCustomer ? "/invoices" : "/dashboard"}
                  className="btn-red"
                >
                  {isCustomer ? "🧾 فواتيري" : "فتح أمر صيانة / الملف"}
                </a>
              </div>
            </aside>
          )}

          {selected === null && (
            <aside className="panel side-card">
              <div className="side-head">
                <h2>ملفي الشخصي</h2>
              </div>
              <div className="empty-box">
                <div className="empty-icon">📋</div>
                <h3>لا يوجد ملف عميل مسجل لهذا الحساب بعد</h3>
                <p className="muted">
                  سيتم إنشاء ملفك تلقائياً عند أول زيارة لمركز الصيانة.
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
