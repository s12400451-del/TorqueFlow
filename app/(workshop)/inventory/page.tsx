"use client";
import useRecords from "../_shared/useRecords";
import React, { useState } from "react";
import StatCard from "../_shared/StatCard";
import Icon from "../_shared/Icon";

export default function Inventory() {
  const [items, save] = useRecords("inventory");
  type Part = (typeof items)[number];
  function onAdd(item: Omit<Part, "id" | "icon">) {
    save([{ ...item, id: "NX-" + Date.now(), icon: "build" }, ...items]);
  }
  function onQuantity(id: string, quantity: number) {
    if (Number.isSafeInteger(quantity) && quantity >= 0)
      save(
        items.map((item) => (item.id === id ? { ...item, quantity } : item)),
      );
  }
  function onRemove(id: string) {
    save(items.filter((item) => item.id !== id));
  }
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [minimum, setMinimum] = useState("3");
  const [search, setSearch] = useState("");
  const [lowOnly, setLowOnly] = useState(false);
  const [sort, setSort] = useState("new");
  const lowItems = items.filter((item) => item.quantity <= item.minimum);
  const total = items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0,
  );
  let visible = items.filter((item) =>
    (item.name + " " + item.id).toLowerCase().includes(search.toLowerCase()),
  );
  if (lowOnly)
    visible = visible.filter((item) => item.quantity <= item.minimum);
  if (sort === "quantity")
    visible = [...visible].sort((a, b) => a.quantity - b.quantity);
  if (sort === "price")
    visible = [...visible].sort((a, b) => b.price - a.price);

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const qty = Number(quantity);
    const itemPrice = Number(price);
    const minQty = Number(minimum);
    if (
      !name.trim() ||
      !Number.isFinite(qty) ||
      qty < 0 ||
      !Number.isFinite(itemPrice) ||
      itemPrice < 0 ||
      !Number.isFinite(minQty) ||
      minQty < 0
    ) {
      return;
    }
    onAdd({
      name: name.trim(),
      quantity: Math.floor(qty),
      price: itemPrice,
      minimum: Math.floor(minQty),
    });
    setName("");
    setQuantity("");
    setPrice("");
    setMinimum("3");
  }

  return (
    <div className="space-y-6">
      <section className="card flex flex-col xl:flex-row xl:items-center gap-6 justify-between">
        <div>
          <h1 className="text-2xl font-bold">
            <span className="text-accent ml-2">
              <Icon name="inventory_2" />
            </span>
            إدارة قطع الغيار والمستودع
          </h1>
          <p className="text-muted mt-2">
            نظام الجرد الميداني اللحظي والرقابة على قطع الغيار الاستهلاكية
          </p>
        </div>
        <div className="grid sm:grid-cols-3 gap-3 xl:w-2/3">
          <StatCard
            title="إجمالي المواد"
            value={items.length}
            icon="category"
            note="صنف"
          />
          <StatCard
            title="تحت الحد الأدنى"
            value={lowItems.length}
            icon="warning"
            alert
            note="تنبيه المخزون"
          />
          <StatCard
            title="القيمة الإجمالية"
            value={total.toLocaleString("en-US") + " ₪"}
            icon="payments"
          />
        </div>
      </section>
      <section className="card">
        <h2 className="text-xl font-bold mb-4">
          <span className="text-accent ml-2">
            <Icon name="add_circle" />
          </span>
          إضافة قطعة جديدة للمستودع
        </h2>
        <form
          onSubmit={handleSubmit}
          className="grid sm:grid-cols-2 lg:grid-cols-6 gap-4 items-end"
        >
          <label className="lg:col-span-2">
            اسم القطعة والمواصفة
            <input
              className="field mt-1"
              required
              placeholder="مثال: بواجي ليزر"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </label>
          <label>
            الكمية المتوفرة
            <input
              className="field mt-1"
              required
              type="number"
              min="0"
              step="1"
              value={quantity}
              onChange={(event) => setQuantity(event.target.value)}
            />
          </label>
          <label>
            السعر (₪)
            <input
              className="field mt-1"
              required
              type="number"
              min="0"
              step="0.01"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
            />
          </label>
          <label>
            الحد الأدنى للتنبيه
            <input
              className="field mt-1"
              required
              type="number"
              min="0"
              step="1"
              value={minimum}
              onChange={(event) => setMinimum(event.target.value)}
            />
          </label>
          <button className="btn">
            <Icon name="add" /> إضافة القطعة
          </button>
        </form>
      </section>
      <section className="card">
        <div className="flex flex-wrap items-center gap-4 mb-5">
          <input
            aria-label="بحث"
            className="field max-w-sm"
            placeholder="ابحث عن قطعة برقمها أو اسمها..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={lowOnly}
              onChange={(event) => setLowOnly(event.target.checked)}
            />
            عرض القطع المنخفضة فقط
          </label>
          <select
            aria-label="الترتيب"
            className="field max-w-[200px] mr-auto"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            <option value="new">الترتيب: الأحدث إضافة</option>
            <option value="quantity">الكمية: الأقل أولاً</option>
            <option value="price">السعر: الأعلى أولاً</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="table-head">
              <tr>
                <th>كود القطعة</th>
                <th>اسم القطعة</th>
                <th>الكمية المتوفرة</th>
                <th>السعر الفردي</th>
                <th>الحد الأدنى</th>
                <th>مؤشر الحالة</th>
                <th>إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((item) => (
                <tr
                  key={item.id}
                  className={
                    item.quantity <= item.minimum ? "bg-warning/40" : ""
                  }
                >
                  <td dir="ltr" className="text-xs">
                    {item.id}
                  </td>
                  <td>
                    <Icon name={item.icon} /> {item.name}
                  </td>
                  <td>
                    <div className="flex items-center gap-1">
                      <button
                        aria-label="إنقاص الكمية"
                        className="btn-light"
                        disabled={item.quantity === 0}
                        onClick={() => onQuantity(item.id, item.quantity - 1)}
                      >
                        -
                      </button>
                      <input
                        aria-label="الكمية"
                        className="field w-16 text-center"
                        type="number"
                        min="0"
                        step="1"
                        value={item.quantity}
                        onChange={(event) => {
                          if (event.target.value === "") return;
                          onQuantity(item.id, Number(event.target.value));
                        }}
                      />
                      <button
                        aria-label="زيادة الكمية"
                        className="btn-light"
                        onClick={() => onQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td>{item.price} ₪</td>
                  <td>{item.minimum}</td>
                  <td>
                    <span
                      className={`rounded-full px-3 py-1 text-xs ${item.quantity <= item.minimum ? "bg-warning text-danger" : "bg-green-100 text-green-800"}`}
                    >
                      {item.quantity <= item.minimum ? "خطر النفاذ" : "متوفر"}
                    </span>
                  </td>
                  <td>
                    <button
                      aria-label="حذف القطعة"
                      className="text-danger p-2"
                      onClick={() => {
                        if (window.confirm("حذف هذه القطعة؟"))
                          onRemove(item.id);
                      }}
                    >
                      <Icon name="delete" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {visible.length === 0 && (
          <p className="py-6 text-center text-muted">لا توجد قطع مطابقة</p>
        )}
        <p className="mt-5 text-muted text-xs">
          <Icon name="info" /> الصف المميز يعني أن الكمية وصلت للحد الأدنى أو
          أقل.
        </p>
      </section>
    </div>
  );
}
