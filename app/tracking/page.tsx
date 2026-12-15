"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import "./tracking.css";
import type { Car, MaintenanceRequest } from "@/types";
import { useStoredValue } from "@/hooks/useStoredValue";
import { apiFetch } from "@/lib/api";
import { servicePrices, statusList } from "../services";
import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";

// The five stages
const steps = [
  { title: "1. جديد", text: "تم استلام الطلب وفتح بطاقة التقرير", icon: "📋" },
  { title: "2. فحص", text: "تشخيص كمبيوتر وفحص المركبة", icon: "🔍" },
  { title: "3. إصلاح", text: "تنفيذ الصيانة واستبدال القطع اللازمة", icon: "🔧" },
  { title: "4. جاهزة", text: "اختبار القيادة ومطابقة معايير السلامة", icon: "⏳" },
  { title: "5. تم التسليم", text: "إصدار الشهادة وإعادة المفتاح للعميل", icon: "🔑" },
];

// Center report per stage
const reports = [
  "تم استلام الطلب وهو قيد المراجعة من فريق المركز.",
  "جاري فحص المركبة وتشخيص الأعطال بالأجهزة المعتمدة.",
  "جاري تنفيذ الإصلاح واستبدال القطع اللازمة.",
  "المركبة جاهزة، يرجى مراجعة المركز للاستلام.",
  "تم تسليم المركبة وإصدار الفاتورة.",
];

export default function TrackingPage() {
  const router = useRouter();
  // ===== Data =====
  const [cars, setCars] = useState<Car[]>([]);
  const [requests, setRequests] = useState<MaintenanceRequest[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [updatedAt, setUpdatedAt] = useState("");
  const storedName = useStoredValue("tf-name");
  const storedRole = useStoredValue("tf-role");
  const userName = storedName ?? "";
  const userRole = storedRole ?? "";

  // Read cars and requests from the mock API
  const loadData = useCallback(async () => {
    try {
      const [carsList, requestsList] = await Promise.all([
        apiFetch<Car[]>("/api/cars"),
        apiFetch<MaintenanceRequest[]>("/api/requests"),
      ]);

      const role = localStorage.getItem("tf-role") || "";
      const name = localStorage.getItem("tf-name") || "";

      let visibleCarsList = carsList;
      if (role === "عميل") {
        visibleCarsList = carsList.filter(
          (car) => (car.owner || "أحمد منصور") === name,
        );
      }

      setCars(carsList);
      setRequests(requestsList);

      // Fall back to the first car if the selected one no longer exists
      setSelectedId((prev) => {
        const stillThere = visibleCarsList.some((car) => car.id === prev);
        if (stillThere) return prev;
        return visibleCarsList.length > 0 ? visibleCarsList[0].id : null;
      });

      setUpdatedAt(new Date().toLocaleTimeString("ar"));
    } catch {
      setCars([]);
      setRequests([]);
      setSelectedId(null);
      setUpdatedAt(new Date().toLocaleTimeString("ar"));
    }
  }, []);

  // On initial page load
  useEffect(() => {
    const role = localStorage.getItem("tf-role");
    if (role === "مديرة النظام") {
      router.replace("/operations");
      return;
    }
    if (role !== "عميل") {
      router.replace("/login");
      return;
    }
    const frame = requestAnimationFrame(() => {
      void loadData();
    });
    return () => cancelAnimationFrame(frame);
  }, [loadData, router]);

  // Customers see only their own cars and requests; managers see everything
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

  // ===== Current car and request =====
  const selectedCar = visibleCars.find((car) => car.id === selectedId);
  const carRequests = visibleRequests.filter((request) => request.carId === selectedId);
  const currentRequest = carRequests[carRequests.length - 1]; // Latest request

  // Current stage index (0 to 4)
  let stage = 0;
  if (currentRequest) {
    const index = statusList.indexOf(currentRequest.status);
    stage = index >= 0 ? index : 0;
  }

  const price = currentRequest ? servicePrices[currentRequest.service] ?? 0 : 0;

  // Per-stage state: done, active, or wait
  function getStepState(index: number) {
    if (stage === steps.length - 1 || index < stage) return "done";
    if (index === stage) return "active";
    return "wait";
  }

  return (
    <>
      <SiteNav active="tracking" />

      <main className="tr-page">
        <p className="step-hint">
          الخطوة 3: تابع حالة طلبك من الاستلام حتى التسليم.
        </p>

        {/* 1. Heading and car selector */}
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

        {/* Empty state when there is no car or request */}
        {!currentRequest && (
          <section className="tr-box tr-empty">
            <h2>{selectedCar ? "ما في طلبات صيانة لهالسيارة" : "ما عندك سيارات مسجلة"}</h2>
            <p className="tr-gray">
              {selectedCar
                ? "ارسل طلب صيانة من لوحة التحكم وبيظهر مساره هون."
                : "أضف سيارتك من لوحة التحكم أولاً."}
            </p>
            <Link href="/dashboard">الذهاب للوحة التحكم ←</Link>
          </section>
        )}

        {currentRequest && selectedCar && (
          <>
            {/* 2. Maintenance timeline */}
            <section className="tr-box">
              <div className="tr-row">
                <h2>مسار مركز خدمات السيارات الهندسي</h2>

                <div className="tr-head-actions">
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

            {/* 3. Order details and financial summary */}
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
                  آخر تحديث للصفحة: {updatedAt}. اضغط &quot;تحديث الحالة&quot; لرؤية آخر حالة.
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

                <button className="tr-btn" onClick={() => { void loadData(); }}>
                  تحديث الحالة الآن
                </button>
              </section>

            </div>

            {/* 4. Visual documentation */}
            <section className="tr-box">
              <div className="tr-row">
                <h2>التوثيق المرئي للفحص - مركز خدمات السيارات</h2>
                <small className="tr-gray">آخر تحديث: {updatedAt}</small>
              </div>

              <div className="tr-photos">
                <div className="tr-photo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/customer-car.jpg" alt="" />
                  <p>فحص سماكة الديسك الأمامي</p>
                </div>
                <div className="tr-photo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/customer-car.jpg" alt="" />
                  <p>سحب وتنظيف زيت الهيدروليك</p>
                </div>
                <div className="tr-photo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/customer-car.jpg" alt="" />
                  <p>معايرة حساسات ABS الإلكترونية</p>
                </div>
              </div>
            </section>
          </>
        )}

      </main>

      <SiteFooter />
    </>
  );
}