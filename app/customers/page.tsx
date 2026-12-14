"use client";

import { useEffect, useState, type FormEvent } from "react";
import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";
import type { MaintenanceRequest } from "../types";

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
  const [userRole, setUserRole] = useState("");
  const [list, setList] = useState<Customer[]>(customers);
  const [activeOrders, setActiveOrders] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newCar, setNewCar] = useState("");

  useEffect(() => {
    const name = window.localStorage.getItem("tf-name");
    const role = window.localStorage.getItem("tf-role");
    if (role !== "عميل" && role !== "مديرة النظام") {
      window.location.href = "/login";
      return;
    }

    setUserName(name || "");
    setUserRole(role);

    const savedCustomers = window.localStorage.getItem("torqueflow-customers");
    if (savedCustomers !== null) {
      setList(JSON.parse(savedCustomers));
    }

    const savedRequests = window.localStorage.getItem("requests");
    if (savedRequests !== null) {
      const requests: MaintenanceRequest[] = JSON.parse(savedRequests);
      setActiveOrders(
        requests.filter((request) => request.status !== "تم التسليم").length,
      );
    }
  }, []);

  const isCustomer = userRole === "عميل";
  const isManager = userRole === "مديرة النظام";

  let visibleCustomers: Customer[] = [];
  if (isCustomer) {
    visibleCustomers = list.filter((customer) => customer.name === userName);
  } else if (isManager) {
    visibleCustomers = list;
  }

  let totalCars = 0;
  for (const customer of visibleCustomers) {
    totalCars = totalCars + customer.cars;
  }

  function handleAddCustomer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isManager) {
      return;
    }
    if (newName.trim() === "" || newPhone.trim() === "") {
      return;
    }

    const newCustomer: Customer = {
      id: String(4500 + list.length),
      name: newName.trim(),
      phone: newPhone.trim(),
      email: newEmail.trim() || "-",
      car: newCar.trim() || "-",
      cars: 1,
      orders: 0,
      lastVisit: "اليوم",
      badge: "ملف عميل مميز",
    };
    const updated = [newCustomer, ...list];
    setList(updated);
    window.localStorage.setItem("torqueflow-customers", JSON.stringify(updated));
    setSelectedId(newCustomer.id);
    setNewName("");
    setNewPhone("");
    setNewEmail("");
    setNewCar("");
    setShowForm(false);
  }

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
                <strong>{list.length}</strong>
                <span>عميل</span>
              </div>
              <div className="mini-stat">
                <small>مركبات مسجلة</small>
                <strong>{totalCars}</strong>
                <span>مركبة</span>
              </div>
              <div className="mini-stat">
                <small>طلبات جارية</small>
                <strong className="accent">{activeOrders}</strong>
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

          {!isCustomer && (
            <button
              type="button"
              className="btn-red"
              onClick={() => setShowForm(!showForm)}
            >
              + إضافة عميل
            </button>
          )}
        </div>

        {showForm && isManager && (
          <form
            className="search-bar panel"
            style={{ flexWrap: "wrap" }}
            onSubmit={handleAddCustomer}
          >
            <input
              className="search-input"
              placeholder="اسم العميل"
              required
              value={newName}
              onChange={(event) => setNewName(event.target.value)}
            />
            <input
              className="search-input"
              placeholder="رقم الهاتف"
              required
              value={newPhone}
              onChange={(event) => setNewPhone(event.target.value)}
            />
            <input
              className="search-input"
              placeholder="البريد الإلكتروني"
              value={newEmail}
              onChange={(event) => setNewEmail(event.target.value)}
            />
            <input
              className="search-input"
              placeholder="المركبة"
              value={newCar}
              onChange={(event) => setNewCar(event.target.value)}
            />
            <button type="submit" className="btn-red">
              حفظ العميل
            </button>
          </form>
        )}

        <div className="cust-grid">
          <div className="panel table-panel">
            <div className="table-head">
              <h2>جدول السجلات المعتمدة</h2>
              <span className="muted">
                {isCustomer
                  ? "سجلك الشخصي فقط"
                  : `عرض ${filteredCustomers.length} من أصل ${visibleCustomers.length} سجل`}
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
                          <a
                            href={isCustomer ? "/my-invoices" : "/invoices"}
                            className="mini-btn"
                          >
                            🧾
                          </a>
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
                <span className="muted">
                  إجمالي السجلات المعروضة: {filteredCustomers.length}
                </span>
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
                <a
                  href={isCustomer ? "/my-invoices" : "/invoices"}
                  className="btn-outline"
                >
                  🧾 سجل الفواتير
                </a>
                <a
                  href={isCustomer ? "/my-invoices" : "/dashboard"}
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
