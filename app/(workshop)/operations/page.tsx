"use client";
import {useRouter} from "next/navigation";
import data from "../_shared/data.json";
import useRecords from "../_shared/useRecords";
import React, { useState } from "react";
import StatCard from "../_shared/StatCard";
import Icon from "../_shared/Icon";

const statuses = ["جديد", "فحص", "إصلاح", "جاهزة", "تم التسليم"];
const statusColors = [
  "bg-blue-100 text-blue-800",
  "bg-yellow-100 text-yellow-800",
  "bg-peach text-accent",
  "bg-green-100 text-green-800",
  "bg-soft text-ink",
];

export default function Dashboard() {
  const [items] = useRecords("inventory");
  const [orders, save] = useRecords("orders");
  const summary = data.dashboard;
  function onAdd(order: { customer: string; service: string }) {
    save([
      { ...order, id: "NX-" + Date.now(), status: "جديد", time: "الآن" },
      ...orders,
    ]);
  }
  const router = useRouter();
  function onInventory() {
    router.push("/inventory");
  }
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<(typeof orders)[number] | null>(
    null,
  );
  const [showForm, setShowForm] = useState(false);
  const [customer, setCustomer] = useState("");
  const [service, setService] = useState("");
  const [page, setPage] = useState(1);
  const lowItems = items.filter((item) => item.quantity <= item.minimum);
  const visible = orders.filter(
    (order) => filter === "all" || order.status === filter,
  );
  const pageCount = Math.max(1, Math.ceil(visible.length / 5));
  const newOrderCount = orders.filter((order) => order.status === "جديد").length;
  const inProgressCount = orders.filter(
    (order) => order.status === "فحص" || order.status === "إصلاح",
  ).length;
  const completedCount = orders.filter(
    (order) => order.status === "جاهزة" || order.status === "تم التسليم",
  ).length;
  const completionRate =
    orders.length > 0 ? Math.round((completedCount / orders.length) * 100) : 0;

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!customer.trim() || !service.trim()) return;
    onAdd({ customer: customer.trim(), service: service.trim() });
    setCustomer("");
    setService("");
    setShowForm(false);
    setFilter("all");
    setPage(1);
  }

  return (
    <div className="space-y-6">
      <section className="card flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-accent font-semibold mb-2">
            <Icon name="precision_manufacturing" /> المركز الهندسي المتقدم
          </p>
          <h1 className="text-2xl md:text-3xl font-bold">
            لوحة مؤشرات مركز خدمات السيارات والعمليات
          </h1>
          <p className="text-muted mt-2">
            متابعة تدفق صيانة المركبات، الإيرادات، وتوزيع أحمال العمل.
          </p>
        </div>
        <div className="bg-panel rounded-lg p-3">
          <Icon name="calendar_today" />{" "}
          {new Date().toLocaleDateString("ar-PS")}
          <p className="text-muted mt-1">الوردية الصباحية</p>
        </div>
      </section>
      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="طلبات جديدة"
          value={newOrderCount}
          icon="fiber_new"
          note="بانتظار الموافقة الفنية"
        />
        <StatCard
          title="قيد التنفيذ"
          value={inProgressCount}
          icon="build_circle"
          note="في صالة الصيانة المركزية"
        />
        <StatCard
          title="الإيرادات اليومية / الشهرية"
          value={summary.revenue.toLocaleString("en-US") + " ₪"}
          icon="payments"
          note="بيانات تجريبية"
        />
        <div>
          <StatCard
            title="قطع قليلة"
            value={lowItems.length}
            icon="warning"
            alert={lowItems.length > 0}
            note={lowItems.length ? lowItems[0].name : "المخزون بحالة جيدة"}
          />
          <button
            className="text-accent mt-2 font-semibold"
            onClick={onInventory}
          >
            تفقد سريع ←
          </button>
        </div>
      </section>
      <section className="card">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-lg">معدل الإنجاز اليومي</h2>
          <strong className="text-xl text-accent">{completionRate}%</strong>
        </div>
        <div className="h-3 bg-soft rounded-full mt-3 overflow-hidden">
          <div
            className="h-full bg-accent rounded-full"
            style={{ width: completionRate + "%" }}
          />
        </div>
        <p className="text-muted mt-2">متوسط التسليم: 54 دقيقة / للمركبة</p>
      </section>
      <section className="card">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="font-bold text-xl">
              <Icon name="assignment" /> آخر الطلبات المسجلة
            </h2>
            <p className="text-muted mt-1">
              أحدث تذاكر العمل في صالة الاستقبال والورشة
            </p>
          </div>
          <div className="flex gap-2 items-center">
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
            <button
              className="btn whitespace-nowrap"
              onClick={() => setShowForm(!showForm)}
            >
              + فتح تذكرة عمل
            </button>
          </div>
        </div>
        {showForm && (
          <form
            className="bg-panel p-4 rounded-lg mb-4 grid sm:grid-cols-3 gap-3 items-end"
            onSubmit={handleSubmit}
          >
            <label>
              اسم العميل
              <input
                className="field bg-white mt-1"
                required
                value={customer}
                onChange={(event) => setCustomer(event.target.value)}
              />
            </label>
            <label>
              الخدمة المطلوبة
              <input
                className="field bg-white mt-1"
                required
                value={service}
                onChange={(event) => setService(event.target.value)}
              />
            </label>
            <button className="btn">حفظ التذكرة</button>
          </form>
        )}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="table-head">
              <tr>
                <th>رقم الطلب</th>
                <th>العميل</th>
                <th>الخدمة المطلوبة</th>
                <th>التاريخ والوقت</th>
                <th>الحالة التشغيلية</th>
                <th>الإجراء</th>
              </tr>
            </thead>
            <tbody>
              {visible.slice((page - 1) * 5, page * 5).map((order) => (
                <tr key={order.id}>
                  <td dir="ltr" className="font-semibold text-accent">
                    #{order.id}
                  </td>
                  <td>{order.customer}</td>
                  <td>{order.service}</td>
                  <td>{order.time}</td>
                  <td>
                    <span
                      className={`rounded-full px-3 py-1 text-xs ${statusColors[statuses.indexOf(order.status)]}`}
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
        {visible.length === 0 && (
          <p className="text-center py-6 text-muted">لا توجد طلبات</p>
        )}
        <div className="flex flex-wrap justify-between items-center gap-3 mt-4">
          <span className="text-muted">
            إجمالي الطلبات المعروضة: {visible.length}
          </span>
          <div className="flex gap-2 items-center">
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
          <div className="bg-panel rounded-lg p-4 mt-4">
            <div className="flex justify-between">
              <h3 className="font-bold">تفاصيل الطلب #{selected.id}</h3>
              <button className="btn-light" onClick={() => setSelected(null)}>
                إغلاق
              </button>
            </div>
            <p>العميل: {selected.customer}</p>
            <p>الخدمة: {selected.service}</p>
            <p>الحالة: {selected.status}</p>
          </div>
        )}
      </section>
      <section className="grid md:grid-cols-3 gap-4">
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
