"use client";
import { useCallback, useEffect, useState } from "react";
import type { Car, MaintenanceRequest } from "@/types";
import { servicePrices, statusList } from "../../services";
import useRecords from "../_shared/useRecords";
import StatCard from "../_shared/StatCard";
import Icon from "../_shared/Icon";

const statuses = [...statusList];
const statusClasses = [
  "ws-pill-new",
  "ws-pill-inspect",
  "ws-pill-repair",
  "ws-pill-ready",
  "ws-pill-delivered",
];

type OrderRow = {
  id: string;
  customer: string;
  service: string;
  time: string;
  status: string;
  car: string;
  description: string;
};

function formatDate(date: string) {
  const parts = date.split("-");
  if (parts.length !== 3) return date;
  return parts[2] + "/" + parts[1] + "/" + parts[0];
}

export default function Dashboard() {
  const [items] = useRecords("inventory");
  const [cars, setCars] = useState<Car[]>([]);
  const [requests, setRequests] = useState<MaintenanceRequest[]>([]);
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<OrderRow | null>(null);
  const [page, setPage] = useState(1);

  const loadData = useCallback(() => {
    const savedCars = window.localStorage.getItem("cars");
    const savedRequests = window.localStorage.getItem("requests");
    setCars(savedCars ? JSON.parse(savedCars) : []);
    setRequests(savedRequests ? JSON.parse(savedRequests) : []);
  }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(loadData);
    window.addEventListener("storage", loadData);
    window.addEventListener("tf-storage-change", loadData);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("storage", loadData);
      window.removeEventListener("tf-storage-change", loadData);
    };
  }, [loadData]);

  const orders: OrderRow[] = [...requests]
    .sort((a, b) => b.id - a.id)
    .map((request) => {
      const car = cars.find((item) => item.id === request.carId);
      return {
        id: "NX-" + String(request.id).padStart(4, "0"),
        customer: request.owner || "أحمد منصور",
        service: request.service,
        time: formatDate(request.date),
        status: request.status,
        car: car
          ? `${car.brand} ${car.model} (${car.year})`
          : "مركبة محذوفة",
        description: request.description,
      };
    });

  const lowItems = items.filter((item) => item.quantity <= item.minimum);
  const visible = orders.filter(
    (order) => filter === "all" || order.status === filter,
  );
  const pageCount = Math.max(1, Math.ceil(visible.length / 5));
  const newOrderCount = orders.filter(
    (order) => order.status === statusList[0],
  ).length;
  const inProgressCount = orders.filter(
    (order) => order.status === statusList[1] || order.status === statusList[2],
  ).length;
  const completedCount = orders.filter(
    (order) =>
      order.status === statusList[3] || order.status === statusList[4],
  ).length;
  const completionRate =
    orders.length > 0 ? Math.round((completedCount / orders.length) * 100) : 0;
  const deliveredStatus = statusList[statusList.length - 1];
  const revenue = requests
    .filter((request) => request.status === deliveredStatus)
    .reduce((sum, request) => sum + (servicePrices[request.service] ?? 0), 0);

  return (
    <div className="ws-stack">
      <p className="step-hint">
        الخطوة 1: نظرة سريعة على الطلبات الواردة وحالة الورشة.
      </p>
      <section className="card ws-card-head">
        <div>
          <p className="ws-kicker">
            <Icon name="precision_manufacturing" /> المركز الهندسي المتقدم
          </p>
          <h1 className="ws-title">
            لوحة العمليات ومؤشرات مركز خدمات السيارات
          </h1>
          <p className="ws-subtitle">
            متابعة طلبات العملاء الحقيقية وتوزيع أحمال العمل.
          </p>
        </div>
        <div className="ws-date-box">
          <Icon name="calendar_today" />{" "}
          {new Date().toLocaleDateString("ar-PS")}
          <p className="ws-date-note">الوردية الصباحية</p>
        </div>
      </section>
      <section className="ws-grid-4">
        <StatCard
          title="طلبات جديدة"
          value={newOrderCount}
          icon="fiber_new"
          note="بانتظار بدء الفحص"
        />
        <StatCard
          title="قيد التنفيذ"
          value={inProgressCount}
          icon="build_circle"
          note="فحص أو إصلاح في الورشة"
        />
        <StatCard
          title="الإيرادات المحققة"
          value={revenue.toLocaleString("en-US") + " ₪"}
          icon="payments"
          note="من الطلبات المسلمة"
        />
        <div>
          <StatCard
            title="قطع قليلة"
            value={lowItems.length}
            icon="warning"
            alert={lowItems.length > 0}
            note={lowItems.length ? lowItems[0].name : "المخزون بحالة جيدة"}
          />
        </div>
      </section>
      <section className="card">
        <div className="ws-between">
          <h2 className="ws-section-title">معدل إنجاز الطلبات</h2>
          <strong className="ws-rate">{completionRate}%</strong>
        </div>
        <div className="ws-progress-track">
          <div
            className="ws-progress-fill"
            style={{ width: completionRate + "%" }}
          />
        </div>
        <p className="ws-note">
          {completedCount} طلب مكتمل من أصل {orders.length} طلب
        </p>
      </section>
      <section className="card">
        <div className="ws-orders-head">
          <div>
            <h2 className="ws-title-xl">
              <Icon name="assignment" /> آخر الطلبات المسجلة
            </h2>
            <p className="ws-subtitle-sm">
              طلبات الصيانة الواردة من العملاء
            </p>
          </div>
          <div className="ws-toolbar-actions">
            <select
              className="field"
              aria-label="تصفية الطلبات"
              value={filter}
              onChange={(event) => {
                setFilter(event.target.value);
                setPage(1);
              }}
            >
              <option value="all">كل الحالات</option>
              {statuses.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="ws-table-scroll">
          <table>
            <thead>
              <tr>
                <th>رقم الطلب</th>
                <th>العميل</th>
                <th>الخدمة المطلوبة</th>
                <th>التاريخ</th>
                <th>الحالة التشغيلية</th>
                <th>الإجراء</th>
              </tr>
            </thead>
            <tbody>
              {visible.slice((page - 1) * 5, page * 5).map((order) => (
                <tr key={order.id}>
                  <td dir="ltr" className="ws-order-id">
                    #{order.id}
                  </td>
                  <td>{order.customer}</td>
                  <td>{order.service}</td>
                  <td>{order.time}</td>
                  <td>
                    <span
                      className={`ws-pill ${statusClasses[statuses.indexOf(order.status)] ?? ""}`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn-light"
                      onClick={() => setSelected(order)}
                    >
                      التفاصيل
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {visible.length === 0 && <p className="ws-empty">لا توجد طلبات</p>}
        <div className="ws-table-foot">
          <span>إجمالي الطلبات المعروضة: {visible.length}</span>
          <div className="ws-pager">
            <button
              className="btn-light"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              السابق
            </button>
            <span>
              {page} / {pageCount}
            </span>
            <button
              className="btn-light"
              disabled={page === pageCount}
              onClick={() => setPage(page + 1)}
            >
              التالي
            </button>
          </div>
        </div>
        {selected && (
          <div className="ws-detail">
            <div className="ws-between">
              <h3 className="ws-section-title">تفاصيل الطلب #{selected.id}</h3>
              <button className="btn-light" onClick={() => setSelected(null)}>
                إغلاق
              </button>
            </div>
            <p>العميل: {selected.customer}</p>
            <p>السيارة: {selected.car}</p>
            <p>الخدمة: {selected.service}</p>
            <p>وصف العطل: {selected.description || "—"}</p>
            <p>الحالة: {selected.status}</p>
          </div>
        )}
      </section>
      <section className="ws-grid-3">
        <StatCard
          title="ضغط الهواء المركزي"
          value="8.4 BAR"
          icon="speed"
          note="الشبكة مستقرة وجاهزة"
        />
        <StatCard
          title="أجهزة الفحص والكمبيوتر"
          value="4 متصلة"
          icon="power"
          note="حالة الأجهزة التشغيلية"
        />
        <StatCard
          title="وقت الإغلاق المتوقع"
          value="08:00 م"
          icon="schedule"
          note="نهاية الوردية"
        />
      </section>
    </div>
  );
}
