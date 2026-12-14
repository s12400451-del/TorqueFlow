"use client";

import { useState, useEffect } from "react";
import "./tracking.css";
import type { Car, MaintenanceRequest } from "../types";
import { servicePrices, statusList } from "../services";
import SiteNav from "../components/SiteNav";

// المراحل الخمسة
const steps = [
  { title: "1. جديد", text: "تم استلام الطلب وفتح بطاقة التقرير", icon: "📋" },
  { title: "2. فحص", text: "تشخيص كمبيوتر وفحص المركبة", icon: "🔍" },
  { title: "3. إصلاح", text: "تنفيذ الصيانة واستبدال القطع اللازمة", icon: "🔧" },
  { title: "4. جاهزة", text: "اختبار القيادة ومطابقة معايير السلامة", icon: "⏳" },
  { title: "5. تم التسليم", text: "إصدار الشهادة وإعادة المفتاح للعميل", icon: "🔑" },
];

// تقرير المركز حسب المرحلة
const reports = [
  "تم استلام الطلب وهو قيد المراجعة من فريق المركز.",
  "جاري فحص المركبة وتشخيص الأعطال بالأجهزة المعتمدة.",
  "جاري تنفيذ الإصلاح واستبدال القطع اللازمة.",
  "المركبة جاهزة، يرجى مراجعة المركز للاستلام.",
  "تم تسليم المركبة وإصدار الفاتورة.",
];

export default function TrackingPage() {
  // ===== البيانات =====
  const [cars, setCars] = useState<Car[]>([]);
  const [requests, setRequests] = useState<MaintenanceRequest[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [updatedAt, setUpdatedAt] = useState("");
  const [userName, setUserName] = useState("");
  const [userRole, setUserRole] = useState("");

  // قراءة السيارات والطلبات من المتصفح (نفس اللي حفظته الداش بورد)
  function loadData() {
    const savedCars = localStorage.getItem("cars");
    const savedRequests = localStorage.getItem("requests");

    const carsList: Car[] = savedCars ? JSON.parse(savedCars) : [];
    const requestsList: MaintenanceRequest[] = savedRequests ? JSON.parse(savedRequests) : [];

    const role = localStorage.getItem("tf-role") || "";
    const name = localStorage.getItem("tf-name") || "";

    let visibleCarsList = carsList;
    if (role === "عميل") {
      visibleCarsList = carsList.filter((car) => (car.owner || "أحمد منصور") === name);
    }

    setCars(carsList);
    setRequests(requestsList);

    // إذا السيارة المحددة مش موجودة، نختار أول سيارة
    const stillThere = visibleCarsList.some((car) => car.id === selectedId);
    if (!stillThere) {
      setSelectedId(visibleCarsList.length > 0 ? visibleCarsList[0].id : null);
    }

    setUpdatedAt(new Date().toLocaleTimeString("ar"));
  }

  // أول ما تفتح الصفحة
  useEffect(() => {
    const role = localStorage.getItem("tf-role");
    if (role !== "عميل" && role !== "مديرة النظام") {
      window.location.href = "/login";
      return;
    }
    setUserName(localStorage.getItem("tf-name") || "");
    setUserRole(role);
    loadData();
  }, []);

  // العميل يشوف سياراته وطلباته فقط، والمديرة تشوف الكل
  let visibleCars = cars;
  let visibleRequests = requests;
  if (userRole === "عميل") {
    visibleCars = cars.filter((car) => (car.owner || "أحمد منصور") === userName);
    visibleRequests = requests.filter((request) => (request.owner || "أحمد منصور") === userName);
  }
  if (userRole === "") {
    visibleCars = [];
    visibleRequests = [];
  }

  // ===== السيارة والطلب الحالي =====
  const selectedCar = visibleCars.find((car) => car.id === selectedId);
  const carRequests = visibleRequests.filter((request) => request.carId === selectedId);
  const currentRequest = carRequests[carRequests.length - 1]; // آخر طلب

  // رقم المرحلة الحالية (0 إلى 4)
  let stage = 0;
  if (currentRequest) {
    const index = statusList.indexOf(currentRequest.status);
    stage = index >= 0 ? index : 0;
  }

  const price = currentRequest ? servicePrices[currentRequest.service] ?? 0 : 0;

  // حالة كل مرحلة: done أو active أو wait
  function getStepState(index: number) {
    if (stage === steps.length - 1 || index < stage) return "done";
    if (index === stage) return "active";
    return "wait";
  }

  // للتجربة: ينقل الطلب للمرحلة اللي بعدها (مثل ما يعمل الفني)
  function advanceStage() {
    if (userRole !== "مديرة النظام") return;
    if (!currentRequest || stage >= statusList.length - 1) return;

    const updated = requests.map((request) =>
      request.id === currentRequest.id
        ? { ...request, status: statusList[stage + 1] }
        : request
    );

    setRequests(updated);
    localStorage.setItem("requests", JSON.stringify(updated));
  }

  return (
    <>
      <SiteNav active="tracking" />

      <main className="tr-page">

        {/* 1. العنوان واختيار المركبة */}
        <section className="tr-box tr-header">
          <div>
            <p className="tag">● نظام المراقبة الحية | LIVE TELEMETRY</p>
            <h1>تتبع الصيانة الحالية</h1>
            <p className="tr-gray">متابعة مسار صيانة مركبتك خطوة بخطوة حتى الاستلام بأعلى معايير الدقة والشفافية.</p>
          </div>

          <div>
            <p>المركبة المحددة</p>
            <select
              className="tr-select"
              value={selectedId ?? ""}
              onChange={(e) => setSelectedId(Number(e.target.value))}
            >
              {visibleCars.length === 0 && <option value="">ما في سيارات مسجلة</option>}
              {visibleCars.map((car) => (
                <option key={car.id} value={car.id}>
                  {car.brand} {car.model} {car.year} (لوحة: {car.plate})
                </option>
              ))}
            </select>
          </div>
        </section>

        {/* إذا ما في سيارة أو ما في طلب */}
        {!currentRequest && (
          <section className="tr-box tr-empty">
            <h2>{selectedCar ? "ما في طلبات صيانة لهالسيارة" : "ما عندك سيارات مسجلة"}</h2>
            <p className="tr-gray">
              {selectedCar
                ? "ارسل طلب صيانة من لوحة التحكم وبيظهر مساره هون."
                : "أضف سيارتك من لوحة التحكم أولاً."}
            </p>
            <a href="/dashboard">الذهاب للوحة التحكم ←</a>
          </section>
        )}

        {currentRequest && selectedCar && (
          <>
            {/* 2. مسار الصيانة */}
            <section className="tr-box">
              <div className="tr-row">
                <h2>مسار مركز خدمات السيارات الهندسي</h2>

                <div className="tr-head-actions">
                  {/* تحديث المرحلة متاح للمديرة فقط */}
                  {userRole === "مديرة النظام" && stage < statusList.length - 1 && (
                    <button className="tr-demo" onClick={advanceStage}>
                      ▶ نقل الطلب للمرحلة التالية
                    </button>
                  )}
                  <small className="tr-pill">
                    رقم أمر العمل: #NX-{String(currentRequest.id).slice(-4)}
                  </small>
                </div>
              </div>

              <div className="tr-steps">
                {steps.map((step, index) => {
                  const state = getStepState(index);

                  return (
                    <div
                      key={step.title}
                      className={state === "done" ? "tr-step" : "tr-step " + state}
                    >
                      <div className="tr-step-top">
                        <div className="tr-circle">
                          {state === "done" ? "✓" : state === "active" ? "🔧" : step.icon}
                        </div>
                        <small className="tr-pill">
                          {state === "done" ? "مكتمل" : state === "active" ? "جاري العمل" : "انتظار"}
                        </small>
                      </div>
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </div>
                  );
                })}
              </div>

              <div className="tr-report">
                <b>تقرير المركز المباشر (الفني المختص: م. وسيم نجار)</b>
                <p>{reports[stage]}</p>
              </div>
            </section>

            {/* 3. بيانات الأمر + الملخص المالي */}
            <div className="tr-grid">

              <section className="tr-box tr-main">
                <div className="tr-row">
                  <h2>بيانات أمر الصيانة - مركز خدمات السيارات</h2>
                  <small className="tr-pill orange">محطة العمل #{stage + 1}</small>
                </div>

                <div className="tr-two">
                  <div className="tr-info">
                    <small>نوع الخدمة المطلوبة</small>
                    <p>{currentRequest.service}</p>
                  </div>
                  <div className="tr-info">
                    <small>الموعد المحدد للدخول</small>
                    <p>{currentRequest.date}</p>
                  </div>
                </div>

                <div className="tr-info">
                  <b>وصف المشكلة (المدخل من العميل)</b>
                  <p className="tr-quote">
                    {currentRequest.description || "لم يتم إدخال وصف للمشكلة."}
                  </p>
                </div>

                <p className="tr-note">
                  آخر تحديث للصفحة: {updatedAt}. اضغط "تحديث الحالة" لرؤية آخر حالة.
                </p>
              </section>

              <section className="tr-box tr-side">
                <h2>الملخص المالي المعتمد</h2>

                <div className="tr-total">
                  <small>التكلفة المبدئية المعتمدة</small>
                  <p className="tr-price">₪{price}</p>
                  <small className="tr-pill">قيد التجهيز في الفاتورة النهائية</small>
                </div>

                <div className="tr-item">
                  <p>{currentRequest.service}:</p>
                  <b>₪{price}</b>
                </div>
                <div className="tr-item">
                  <p>فحص سلامة عام مجاني:</p>
                  <b className="tr-red">₪0</b>
                </div>

                <button className="tr-btn" onClick={loadData}>
                  تحديث الحالة الآن
                </button>
              </section>

            </div>

            {/* 4. التوثيق المرئي */}
            <section className="tr-box">
              <div className="tr-row">
                <h2>التوثيق المرئي للفحص - مركز خدمات السيارات</h2>
                <small className="tr-gray">آخر تحديث: {updatedAt}</small>
              </div>

              <div className="tr-photos">
                <div className="tr-photo">
                  <img src="/images/customer-car.jpg" alt="" />
                  <p>فحص سماكة الديسك الأمامي</p>
                </div>
                <div className="tr-photo">
                  <img src="/images/customer-car.jpg" alt="" />
                  <p>سحب وتنظيف زيت الهيدروليك</p>
                </div>
                <div className="tr-photo">
                  <img src="/images/customer-car.jpg" alt="" />
                  <p>معايرة حساسات ABS الإلكترونية</p>
                </div>
              </div>
            </section>
          </>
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