"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import "./dashboard.css";
import type { Car, MaintenanceRequest } from "@/types";
import { useStoredValue } from "@/hooks/useStoredValue";
import { apiFetch } from "@/lib/api";
import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";

// Available service types
const services = [
  "باقة الزيوت الفائقة",
  "نظام الفرامل والسلامة",
  "تشخيص إلكتروني OBD-II",
  "صيانة التكييف المركزي",
];

export default function DashboardPage() {
  const router = useRouter();
  // ===== Core data =====
  const [cars, setCars] = useState<Car[]>([]);
  const [requests, setRequests] = useState<MaintenanceRequest[]>([]);
  const storedName = useStoredValue("tf-name");
  const storedRole = useStoredValue("tf-role");
  const userName = storedName ?? "";
  const userRole = storedRole ?? "";

  function isOwnedByCurrentUser(car: Car) {
    return (car.owner || "أحمد منصور") === userName;
  }

  // ===== Add car form fields =====
  const [plate, setPlate] = useState("");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [carError, setCarError] = useState("");

  // ===== Maintenance request form =====
  const [bookingCarId, setBookingCarId] = useState<number | null>(null);
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [bookingError, setBookingError] = useState("");

  // ===== UI state =====
  const [historyCarId, setHistoryCarId] = useState<number | null>(null);
  const [message, setMessage] = useState("");

  // Load saved data on initial page load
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

    let ignore = false;

    Promise.all([
      apiFetch<Car[]>("/api/cars"),
      apiFetch<MaintenanceRequest[]>("/api/requests"),
    ])
      .then(([carsData, requestsData]) => {
        if (ignore) return;
        setCars(carsData);
        setRequests(requestsData);
      })
      .catch(() => {
        if (ignore) return;
        setCars([]);
        setRequests([]);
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
    visibleRequests = requests.filter((request) => (request.owner || "أحمد منصور") === userName);
  }
  if (userRole === "") {
    visibleCars = [];
    visibleRequests = [];
  }

  // ===== Add car =====
  async function addCar() {
    const yearNumber = Number(year);

    if (!plate.trim() || !brand.trim() || !model.trim() || !year) {
      setCarError("عبّي كل الحقول");
      return;
    }
    if (yearNumber < 1980 || yearNumber > 2030) {
      setCarError("سنة الصنع لازم تكون بين 1980 و 2030");
      return;
    }
    if (cars.some((car) => car.plate === plate.trim())) {
      setCarError("هاي اللوحة مسجلة من قبل");
      return;
    }

    try {
      const newCar = await apiFetch<Car>("/api/cars", {
        method: "POST",
        body: JSON.stringify({
          plate: plate.trim(),
          brand: brand.trim(),
          model: model.trim(),
          year: yearNumber,
          owner: userName,
        }),
      });

      setCars((current) => [...current, newCar]);

      // Clear the fields
      setPlate("");
      setBrand("");
      setModel("");
      setYear("");
      setCarError("");
      setMessage("تمت إضافة السيارة بنجاح");
    } catch (error) {
      setCarError(
        error instanceof Error ? error.message : "تعذر حفظ السيارة",
      );
    }
  }

  // ===== Delete car =====
  async function deleteCar(id: number) {
    const car = cars.find((item) => item.id === id);
    if (!car || !isOwnedByCurrentUser(car)) return;

    if (!confirm("متأكد بدك تحذف هالسيارة؟")) {
      return;
    }

    try {
      await apiFetch<{ ok: boolean }>(`/api/cars/${id}`, {
        method: "DELETE",
      });

      setCars((current) => current.filter((item) => item.id !== id));
      setRequests((current) =>
        current.filter((request) => request.carId !== id),
      );

      if (bookingCarId === id) closeBooking();
      if (historyCarId === id) setHistoryCarId(null);
      setMessage("تم حذف السيارة");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "تعذر حذف السيارة",
      );
    }
  }

  // ===== Open and close the maintenance form =====
  function openBooking(id: number) {
    const car = visibleCars.find((item) => item.id === id);
    if (!car || !isOwnedByCurrentUser(car)) return;
    setBookingCarId(id);
    setBookingError("");
    setMessage("");
  }

  function closeBooking() {
    setBookingCarId(null);
    setService("");
    setDate("");
    setDescription("");
    setBookingError("");
  }

  // Triggered by clicking a quick-service card
  function chooseService(name: string) {
    const ownCars = visibleCars.filter(isOwnedByCurrentUser);
    if (ownCars.length === 0) {
      setMessage("أضف سيارة أولاً قبل طلب الصيانة");
      return;
    }
    const selectedId =
      bookingCarId !== null && ownCars.some((car) => car.id === bookingCarId)
        ? bookingCarId
        : ownCars[0].id;
    setBookingCarId(selectedId);
    setService(name);
    setBookingError("");
    setMessage("");
  }

  // ===== Submit maintenance request =====
  async function sendRequest() {
    if (bookingCarId === null) return;
    const targetCar = visibleCars.find((car) => car.id === bookingCarId);
    if (!targetCar || !isOwnedByCurrentUser(targetCar)) return;

    if (!service || !date || description.trim() === "") {
      setBookingError("اختر نوع الخدمة والتاريخ واكتب وصف العطل");
      return;
    }

    try {
      const newRequest = await apiFetch<MaintenanceRequest>("/api/requests", {
        method: "POST",
        body: JSON.stringify({
          carId: bookingCarId,
          service,
          date,
          description: description.trim(),
          owner: userName,
        }),
      });

      setRequests((current) => [...current, newRequest]);
      closeBooking();
      setMessage("تم إرسال الطلب، سيتم تأكيد الموعد خلال 60 دقيقة");
    } catch (error) {
      setBookingError(
        error instanceof Error ? error.message : "تعذر إرسال الطلب",
      );
    }
  }

  // Car currently being booked, if any
  const bookingCar = visibleCars.find(
    (car) => car.id === bookingCarId && isOwnedByCurrentUser(car)
  );
  let activeRequests = 0;
  for (const request of visibleRequests) {
    if (request.status !== "تم التسليم") {
      activeRequests = activeRequests + 1;
    }
  }

  return (
    <>
      <SiteNav active="dashboard" />

      <main className="db-page">

        {/* 1. Welcome and statistics */}
        <section className="db-top">
          <div>
            <p className="tag">🚘 لوحة تحكم المركبات الشخصية</p>
            <h1>أهلاً بك، {userName || "زائر"}</h1>
            <p className="db-gray">
              أدر أسطول سياراتك، تتبع السجل الهندسي والميكانيكي، واطلب مواعيد الصيانة الدورية المعتمدة في مركز تورك فلو (TorqueFlow).
            </p>
          </div>

          <div className="db-stats">
            <div className="db-stat">
              <div className="db-icon">🚘</div>
              <div>
                <small>المركبات النشطة</small>
                <p>{visibleCars.length} سيارة</p>
              </div>
            </div>
            <div className="db-stat">
              <div className="db-icon">🛠</div>
              <div>
                <small>طلبات الصيانة</small>
                <p>{activeRequests} جارية</p>
              </div>
            </div>
          </div>
        </section>

        <div className="db-grid">

          {/* Right column: add car */}
          <div className="db-side">
            <section className="db-box db-form">
              <div className="db-row">
                <h2 className="db-title">إضافة سيارة جديدة</h2>
                <small className="db-pill">خطوة واحدة</small>
              </div>
              <p className="step-hint">الخطوة 1: أضف بيانات سيارتك أولاً.</p>
              <p className="db-gray">أدخل بيانات مركبتك لربطها بملفك الهندسي المعتمد وتسهيل فتح بطاقات الإصلاح الفوري.</p>

              <label>رقم اللوحة</label>
              <input
                placeholder="12-345"
                value={plate}
                onChange={(e) => setPlate(e.target.value)}
              />

              <div className="db-two">
                <div>
                  <label>الماركة (الشركة)</label>
                  <input
                    placeholder="Toyota"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                  />
                </div>
                <div>
                  <label>الموديل (الطراز)</label>
                  <input
                    placeholder="Corolla"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                  />
                </div>
              </div>

              <label>سنة الصنع (1980 - 2030)</label>
              <input
                type="number"
                placeholder="2018"
                value={year}
                onChange={(e) => setYear(e.target.value)}
              />

              {carError && <p className="db-error">{carError}</p>}

              <button className="db-btn orange full" onClick={() => { void addCar(); }}>
                ⊕ حفظ السيارة في حسابي
              </button>
            </section>

            <section className="db-blue db-row">
              <div>
                <h3>ضمان الفحص الهندسي</h3>
                <p className="db-gray">كافة عمليات الصيانة موثقة بتقارير فحص OBD الرقمية وفحص الأجهزة المعتمدة.</p>
              </div>
              <div className="db-icon">🛡</div>
            </section>
          </div>

          {/* Left column */}
          <div className="db-main">
            <div className="db-row" style={{ marginBottom: "16px" }}>
              <h2 className="db-title">سياراتي المسجلة</h2>
              <small className="db-pill">{visibleCars.length} مركبة مسجلة</small>
            </div>

            {message && <p className="db-success">{message}</p>}

            {/* Empty state when there are no cars */}
            {visibleCars.length === 0 && (
              <section className="db-box db-empty">
                <h3>ما عندك سيارات مسجلة</h3>
                <p className="db-gray">أضف سيارتك من النموذج على اليمين.</p>
              </section>
            )}

            {/* One card per car */}
            {visibleCars.map((car) => {
              // Requests for this car only
              const carRequests = visibleRequests.filter((request) => request.carId === car.id);
              const isOwner = isOwnedByCurrentUser(car);

              return (
                <section className="db-box" key={car.id}>
                  <div className="db-car-top">
                    <div className="db-car-name">
                      <div className="db-icon">🚘</div>
                      <div>
                        <h3>{car.brand} {car.model} - {car.year}</h3>
                        <p className="db-gray">
                          اللوحة: <b className="db-plate">{car.plate}</b>
                        </p>
                      </div>
                    </div>
                    <small className="db-pill">● جاهزة للطلب</small>
                  </div>

                  <div className="db-photo">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/customer-car.jpg" alt={car.model} />
                    <p>
                      سجل المسافات: {car.mileage > 0 ? car.mileage.toLocaleString() + " كم" : "غير مسجل"}
                    </p>
                  </div>

                  <div className="db-actions">
                    {isOwner && (
                      <button className="db-btn orange" onClick={() => openBooking(car.id)}>
                        🛠 اطلب صيانة
                      </button>
                    )}
                    <button
                      className="db-btn"
                      onClick={() => setHistoryCarId(historyCarId === car.id ? null : car.id)}
                    >
                      🕘 السجل الفني ({carRequests.length})
                    </button>
                    {isOwner && (
                      <button className="db-btn red" onClick={() => { void deleteCar(car.id); }}>
                        🗑 حذف
                      </button>
                    )}
                  </div>

                  {/* Service history shown after clicking the button */}
                  {historyCarId === car.id && (
                    <div className="db-history">
                      {carRequests.length === 0 && (
                        <p className="db-gray">ما في طلبات صيانة لهالسيارة لسا.</p>
                      )}
                      {carRequests.map((request) => (
                        <div className="db-history-item" key={request.id}>
                          <b>{request.service}</b>
                          <small className="db-gray">{request.date}</small>
                          <small className="db-pill">{request.status}</small>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              );
            })}

            {/* Maintenance request form shown after clicking "request maintenance" */}
            {bookingCar && (
              <section className="db-box db-booking db-form">
                <div className="db-row">
                  <div className="db-car-name">
                    <div className="db-icon">🔔</div>
                    <div>
                      <p className="tag">حجز موعد جديد • {bookingCar.plate}</p>
                      <h3>طلب صيانة: {bookingCar.brand} {bookingCar.model}</h3>
                    </div>
                  </div>
                  <b className="db-close" onClick={closeBooking}>✕</b>
                </div>

                <p className="step-hint">
                  الخطوة 2: اختر الخدمة والتاريخ واكتب وصف العطل ثم أرسل الطلب.
                </p>

                <div className="db-two">
                  <div>
                    <label>نوع الخدمة المطلوبة</label>
                    <select value={service} onChange={(e) => setService(e.target.value)}>
                      <option value="">اختر نوع الخدمة...</option>
                      {services.map((name) => (
                        <option key={name} value={name}>{name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label>التاريخ المفضل للصيانة</label>
                    <input
                      type="date"
                      dir="ltr"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                           />
                  </div>
                </div>

                <label>وصف العطل بالتفصيل</label>
                <textarea
                  placeholder="صف الأصوات غير الطبيعية، اهتزاز المقود، أضواء التحذير..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                ></textarea>

                {bookingError && <p className="db-error">{bookingError}</p>}

                <div className="db-form-bottom">
                  <p className="db-gray">ⓘ سيتم تأكيد الموعد من قبل فريق المركز خلال 60 دقيقة.</p>
                  <div>
                    <button className="db-btn orange" onClick={() => { void sendRequest(); }}>إرسال الطلب</button>
                    <button className="db-btn" onClick={closeBooking}>إلغاء</button>
                  </div>
                </div>
              </section>
            )}

            {/* Guidelines */}
            <section className="db-blue db-row">
              <div>
                <h3>إرشادات إدارة المركبات</h3>
                <p className="db-gray">
                  لم تضف سيارات بعد أو ترغب بإضافة أخرى؟ أضف سيارتك من النموذج أعلاه للاستفادة من المتابعة الآلية لجدول الصيانة والفواتير الإلكترونية الموحدة في مركز خدمات السيارات.
                </p>
              </div>
              <div className="db-icon">🚘</div>
            </section>
          </div>
        </div>

        {/* Quick services: clicking a card opens the maintenance form */}
        <section className="db-box">
          <p className="step-hint">
            الخطوة 2: اختر خدمة سريعة لتحديد العطل وطلب الصيانة.
          </p>
          <div className="db-row">
            <h2>خدمات الصيانة السريعة المتاحة لمركباتك</h2>
            <p className="tag">⚡ خدمة فورية في نفس اليوم</p>
          </div>

          <div className="db-services">
            <div className="db-service" onClick={() => chooseService(services[0])}>
              <p>🛢️</p>
              <h3>باقة الزيوت الفائقة</h3>
              <small className="db-gray">زيوت تخليقية معتمدة حتى 10,000 كم</small>
            </div>
            <div className="db-service" onClick={() => chooseService(services[1])}>
              <p>🛞</p>
              <h3>نظام الفرامل والسلامة</h3>
              <small className="db-gray">فحص سماكة الفحمات وضغط الهيدروليك</small>
            </div>
            <div className="db-service" onClick={() => chooseService(services[2])}>
              <p>💻</p>
              <h3>تشخيص إلكتروني OBD-II</h3>
              <small className="db-gray">كشف الأعطال بالحاسوب وقراءة الحساسات</small>
            </div>
            <div className="db-service" onClick={() => chooseService(services[3])}>
              <p>❄️</p>
              <h3>صيانة التكييف المركزي</h3>
              <small className="db-gray">فحص ضغط الغاز وتنقية دورة التبريد</small>
            </div>
          </div>
        </section>

      </main>

      <SiteFooter />
    </>
  );
}