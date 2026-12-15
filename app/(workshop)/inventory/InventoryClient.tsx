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
    <div className="ws-stack">
      <p className="step-hint">
        متابعة قطع الغيار والكميات وتنبيهات النقص في المستودع.
      </p>
      <section className="card ws-card-head-center">
        <div>
          <h1 className="ws-title">
            <span className="ws-inv-icon">
              <Icon name="inventory_2" />
            </span>
            إدارة قطع الغيار والمستودع
          </h1>
          <p className="ws-subtitle">
            نظام الجرد الميداني اللحظي والرقابة على قطع الغيار الاستهلاكية
          </p>
        </div>
        <div className="ws-inv-stats">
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
        <h2 className="ws-add-title">
          <span className="ws-inv-icon">
            <Icon name="add_circle" />
          </span>
          إضافة قطعة جديدة للمستودع
        </h2>
        <form onSubmit={handleSubmit} className="ws-add-form">
          <label className="ws-span-2">
            اسم القطعة والمواصفة
            <input
              className="field ws-form-field"
              required
              placeholder="مثال: بواجي ليزر"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </label>
          <label>
            الكمية المتوفرة
            <input
              className="field ws-form-field"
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
              className="field ws-form-field"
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
              className="field ws-form-field"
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
        <div className="ws-inv-toolbar">
          <input
            aria-label="بحث"
            className="field ws-inv-search"
            placeholder="ابحث عن قطعة برقمها أو اسمها..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <label className="ws-inv-check">
            <input
              type="checkbox"
              checked={lowOnly}
              onChange={(event) => setLowOnly(event.target.checked)}
            />
            عرض القطع المنخفضة فقط
          </label>
          <select
            aria-label="الترتيب"
            className="field ws-inv-sort"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            <option value="new">الترتيب: الأحدث إضافة</option>
            <option value="quantity">الكمية: الأقل أولاً</option>
            <option value="price">السعر: الأعلى أولاً</option>
          </select>
        </div>
        <div className="ws-table-scroll">
          <table>
            <thead>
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
                    item.quantity <= item.minimum ? "ws-row-warning" : ""
                  }
                >
                  <td dir="ltr" className="ws-code">
                    {item.id}
                  </td>
                  <td>
                    <Icon name={item.icon} /> {item.name}
                  </td>
                  <td>
                    <div className="ws-qty-cell">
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
                        className="field field-qty"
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
                      className={`ws-pill ${item.quantity <= item.minimum ? "ws-pill-low" : "ws-pill-ok"}`}
                    >
                      {item.quantity <= item.minimum ? "خطر النفاذ" : "متوفر"}
                    </span>
                  </td>
                  <td>
                    <button
                      aria-label="حذف القطعة"
                      className="ws-delete-btn"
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
          <p className="ws-empty">لا توجد قطع مطابقة</p>
        )}
        <p className="ws-footnote">
          <Icon name="info" /> الصف المميز يعني أن الكمية وصلت للحد الأدنى أو
          أقل.
        </p>
      </section>
    </div>
  );
}
