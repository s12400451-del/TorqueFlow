"use client";

import { useState, useEffect } from "react";
import "./dashboard.css";
import type { Car, MaintenanceRequest } from "../types";

// أنواع الخدمات المتاحة
const services = [
  "باقة الزيوت الفائقة",
  "نظام الفرامل والسلامة",
  "تشخيص إلكتروني OBD-II",
  "صيانة التكييف المركزي",
];

// السيارة اللي بتظهر أول مرة
const firstCar: Car = {
  id: 1,
  plate: "12-345",
  brand: "Toyota",
  model: "Corolla",
  year: 2018,
  mileage: 86400,
};

export default function DashboardPage() {
  // ===== البيانات الأساسية =====
  const [cars, setCars] = useState<Car[]>([]);
  const [requests, setRequests] = useState<MaintenanceRequest[]>([]);
  const [loaded, setLoaded] = useState(false);

  // ===== حقول فورم إضافة سيارة =====
  const [plate, setPlate] = useState("");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [carError, setCarError] = useState("");

  // ===== فورم طلب الصيانة =====
  const [bookingCarId, setBookingCarId] = useState<number | null>(null);
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [bookingError, setBookingError] = useState("");

  // ===== أشياء ثانية =====
  const [historyCarId, setHistoryCarId] = useState<number | null>(null);
  const [message, setMessage] = useState("");

  // أول ما تفتح الصفحة: نقرأ البيانات المحفوظة بالمتصفح
  useEffect(() => {
    const savedCars = localStorage.getItem("cars");
    const savedRequests = localStorage.getItem("requests");

    if (savedCars) {
      setCars(JSON.parse(savedCars));
    } else {
      setCars([firstCar]);
    }

    if (savedRequests) {
      setRequests(JSON.parse(savedRequests));
    }

    setLoaded(true);
  }, []);

  // كل ما تتغير السيارات: نحفظها
  useEffect(() => {
    if (loaded) {
      localStorage.setItem("cars", JSON.stringify(cars));
    }
  }, [cars, loaded]);

  // كل ما تتغير الطلبات: نحفظها
  useEffect(() => {
    if (loaded) {
      localStorage.setItem("requests", JSON.stringify(requests));
    }
  }, [requests, loaded]);

  // ===== إضافة سيارة =====
  function addCar() {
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

    const newCar: Car = {
      id: Date.now(),
      plate: plate.trim(),
      brand: brand.trim(),
      model: model.trim(),
      year: yearNumber,
      mileage: 0,
    };

    setCars([...cars, newCar]);

    // نفضي الحقول
    setPlate("");
    setBrand("");
    setModel("");
    setYear("");
    setCarError("");
    setMessage("تمت إضافة السيارة بنجاح");
  }

  // ===== حذف سيارة =====
  function deleteCar(id: number) {
    if (!confirm("متأكد بدك تحذف هالسيارة؟")) {
      return;
    }

    setCars(cars.filter((car) => car.id !== id));
    setRequests(requests.filter((request) => request.carId !== id));

    if (bookingCarId === id) closeBooking();
    if (historyCarId === id) setHistoryCarId(null);
    setMessage("تم حذف السيارة");
  }

  // ===== فتح وإغلاق فورم الصيانة =====
  function openBooking(id: number) {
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

  // لما يضغط على كرت من الخدمات السريعة
  function chooseService(name: string) {
    if (cars.length === 0) {
      setMessage("أضف سيارة أولاً قبل طلب الصيانة");
      return;
    }
    setBookingCarId(bookingCarId ?? cars[0].id);
    setService(name);
    setBookingError("");
    setMessage("");
  }

  // ===== إرسال طلب الصيانة =====
  function sendRequest() {
    if (bookingCarId === null) return;

    if (!service || !date) {
      setBookingError("اختر نوع الخدمة والتاريخ");
      return;
    }

    const newRequest: MaintenanceRequest = {
      id: Date.now(),
      carId: bookingCarId,
      service: service,
      date: date,
      description: description,
      status: "قيد المراجعة",
    };

    setRequests([...requests, newRequest]);
    closeBooking();
    setMessage("تم إرسال الطلب، سيتم تأكيد الموعد خلال 60 دقيقة");
  }

  // السيارة اللي عم نحجزلها (إذا في وحدة)
  const bookingCar = cars.find((car) => car.id === bookingCarId);

  return (
    <>
      <nav className="nav">
        <h1 className="logo">TorqueFlow 🚘</h1>

        <div className="links">
          <a href="/">الرئيسية</a>
          <a href="/#services">خدماتنا</a>
          <a href="/about">من نحن</a>
          <a href="/dashboard" className="active">لوحة التحكم</a>
          <a href="/tracking">تتبع الصيانة</a>
          <a href="/invoices">الفواتير</a>
        </div>

        <div className="btns">
          <a href="/login">دخول</a>
          <a href="/register" className="red">تسجيل الدخول</a>
        </div>
      </nav>

      <main className="db-page">

        {/* 1. الترحيب والإحصائيات */}
        <section className="db-top">
          <div>
            <p className="tag">🚘 لوحة تحكم المركبات الشخصية</p>
            <h1>أهلاً بك، أحمد</h1>
            <p className="db-gray">
              أدر أسطول سياراتك، تتبع السجل الهندسي والميكانيكي، واطلب مواعيد الصيانة الدورية المعتمدة في مركز تورك فلو (TorqueFlow).
            </p>
          </div>

          <div className="db-stats">
            <div className="db-stat">
              <div className="db-icon">🚘</div>
              <div>
                <small>المركبات النشطة</small>
                <p>{cars.length} سيارة</p>
              </div>
            </div>
            <div className="db-stat">
              <div className="db-icon">🛠</div>
              <div>
                <small>طلبات الصيانة</small>
                <p>{requests.length} جارية</p>
              </div>
import { useEffect, useState } from "react";
import SiteNav from "../components/SiteNav";
import AdminBar from "../components/AdminBar";
import SiteFooter from "../components/SiteFooter";

type Stage = "new" | "inspection" | "repair" | "ready" | "delivered";

type Job = {
  id: string;
  stage: Stage;
  service: string;
  title: string;
  customer: string;
  car: string;
  time: string;
  price: number;
  badge: string;
  progress: number;
  hot: boolean;
};

type JobCardProps = {
  job: Job;
};

const stages: { key: Stage; title: string; note: string; dot: string }[] = [
  { key: "new", title: "جديد", note: "في انتظار تخصيص فني", dot: "dot-blue" },
  {
    key: "inspection",
    title: "فحص",
    note: "أتم الفحص OBD والمكابح",
    dot: "dot-blue",
  },
  { key: "repair", title: "إصلاح", note: "جارٍ العمل على الإصلاح", dot: "dot-red" },
  {
    key: "ready",
    title: "جاهزة",
    note: "تم الإصلاح والتنظيف الكامل",
    dot: "dot-green",
  },
  {
    key: "delivered",
    title: "تم التسليم",
    note: "تم تسليم البطاقة رقمياً",
    dot: "dot-green",
  },
];

const jobs: Job[] = [
  {
    id: "NX-10199",
    stage: "new",
    service: "فحص",
    title: "فحص فرامل كامل",
    customer: "أحمد الصعيدي",
    car: "Toyota Corolla 2016",
    time: "11:00 ص",
    price: 250,
    badge: "عناية",
    progress: 0,
    hot: false,
  },
  {
    id: "NX-10057",
    stage: "new",
    service: "فحص",
    title: "تشخيص كمبيوتر OBD",
    customer: "سامر الخطيب",
    car: "Hyundai Elantra 2020",
    time: "12:30 م",
    price: 150,
    badge: "جديد",
    progress: 0,
    hot: false,
  },
  {
    id: "NX-10414",
    stage: "inspection",
    service: "زيت",
    title: "تغيير زيت وفلتر أصلي",
    customer: "خليل الرحمن",
    car: "Kia Sportage 2021",
    time: "11:45 ص",
    price: 116,
    badge: "فحص",
    progress: 65,
    hot: false,
  },
  {
    id: "NX-10418",
    stage: "repair",
    service: "إطارات",
    title: "موازنة وتبديل إطارات",
    customer: "عمر الشهري",
    car: "Nissan Altima 2020",
    time: "10:20 ص",
    price: 116,
    badge: "قيد التنفيذ",
    progress: 40,
    hot: true,
  },
  {
    id: "NX-10178",
    stage: "ready",
    service: "تكييف",
    title: "صيانة تكييف وشحن فريون",
    customer: "ياسر الموسوي",
    car: "Kia Rio 2019",
    time: "09:30 ص",
    price: 85,
    badge: "مكتمل",
    progress: 0,
    hot: false,
  },
  {
    id: "NX-10154",
    stage: "delivered",
    service: "دوري",
    title: "صيانة دورية شاملة",
    customer: "رامي ناصر",
    car: "BMW 530i",
    time: "08:15 ص",
    price: 150,
    badge: "تم التسليم",
    progress: 0,
    hot: false,
  },
];

function actionLabel(stage: Stage) {
  if (stage === "new") {
    return "فتح البطاقة +";
  }
  if (stage === "inspection") {
    return "نتيجة تقرير الفحص +";
  }
  if (stage === "repair") {
    return "فتح بطاقة العمل / الفاتورة";
  }
  if (stage === "ready") {
    return "تأكيد التسليم +";
  }
  return "طباعة الفاتورة";
}

function JobCard({ job }: JobCardProps) {
  let chipClass = "chip";
  if (job.hot) {
    chipClass = "chip chip-red";
  } else if (job.stage === "ready" || job.stage === "delivered") {
    chipClass = "chip chip-green";
  }

  return (
    <div className={job.hot ? "wo-card hot" : "wo-card"}>
      <div className="wo-top">
        <span className="wo-id">#{job.id}</span>
        <span className="wo-time">🕒 {job.time}</span>
      </div>

      <h4>{job.title}</h4>

      <p className="wo-meta">👤 {job.customer}</p>
      <p className="wo-meta">🚘 {job.car}</p>

      {job.progress > 0 && (
        <div className="progress">
          <span style={{ width: job.progress + "%" }}></span>
        </div>
      )}

      <div className="wo-bottom">
        <span className={chipClass}>{job.badge}</span>
        <strong className="wo-price">{job.price} ₪</strong>
      </div>

      <button
        type="button"
        className={job.hot ? "mini-btn red" : "mini-btn"}
      >
        {actionLabel(job.stage)}
      </button>
    </div>
  );
}

function DashboardPage() {
  const [service, setService] = useState("الكل");

  useEffect(() => {
    const role = window.localStorage.getItem("tf-role");
    if (role === "عميل") {
      window.location.href = "/invoices";
    }
  }, []);

  return (
    <>
      <SiteNav active="dashboard" />
      <AdminBar active="dashboard" />

      <main className="page-wrap">
        <section className="page-head panel">
          <div>
            <p className="eyebrow">نظام إدارة الورشة</p>
            <h1>لوحة تدفق صيانة مركز خدمات السيارات</h1>
            <p className="page-sub">
              أهلاً بك في اللوحة الحديثة لمتابعة حالة الطلب فورياً في النظام.
            </p>
          </div>

          <div className="head-card">
            <div>
              <span className="head-label">البيانات الحالية</span>
              <strong>18 مركبة</strong>
            </div>
            <div>
              <span className="head-label">معدل الإنجاز</span>
              <strong className="accent">92.4%</strong>
            </div>
          </div>
        </section>

        <div className="db-grid">

          {/* العمود اليمين: إضافة سيارة */}
          <div className="db-side">
            <section className="db-box db-form">
              <div className="db-row">
                <h2 className="db-title">إضافة سيارة جديدة</h2>
                <small className="db-pill">خطوة واحدة</small>
              </div>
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

              <button className="db-btn orange full" onClick={addCar}>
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

          {/* العمود اليسار */}
          <div className="db-main">
            <div className="db-row" style={{ marginBottom: "16px" }}>
              <h2 className="db-title">سياراتي المسجلة</h2>
              <small className="db-pill">{cars.length} مركبة مسجلة</small>
            </div>

            {message && <p className="db-success">{message}</p>}

            {/* إذا ما في سيارات */}
            {cars.length === 0 && (
              <section className="db-box db-empty">
                <h3>ما عندك سيارات مسجلة</h3>
                <p className="db-gray">أضف سيارتك من النموذج على اليمين.</p>
              </section>
            )}

            {/* كرت لكل سيارة */}
            {cars.map((car) => {
              // طلبات هالسيارة بس
              const carRequests = requests.filter((request) => request.carId === car.id);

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
                    <img src="/car.jpg" alt={car.model} />
                    <p>
                      سجل المسافات: {car.mileage > 0 ? car.mileage.toLocaleString() + " كم" : "غير مسجل"}
                    </p>
                  </div>

                  <div className="db-actions">
                    <button className="db-btn orange" onClick={() => openBooking(car.id)}>
                      🛠 اطلب صيانة
                    </button>
                    <button
                      className="db-btn"
                      onClick={() => setHistoryCarId(historyCarId === car.id ? null : car.id)}
                    >
                      🕘 السجل الفني ({carRequests.length})
                    </button>
                    <button className="db-btn red" onClick={() => deleteCar(car.id)}>
                      🗑 حذف
                    </button>
                  </div>

                  {/* السجل الفني: بيظهر لما نضغط الزر */}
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

            {/* طلب صيانة: بيظهر لما نضغط "اطلب صيانة" */}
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

                <label>وصف المشكلة بالتفصيل</label>
                <textarea
                  placeholder="صف الأصوات غير الطبيعية، اهتزاز المقود، أضواء التحذير..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                ></textarea>

                {bookingError && <p className="db-error">{bookingError}</p>}

                <div className="db-form-bottom">
                  <p className="db-gray">ⓘ سيتم تأكيد الموعد من قبل فريق المركز خلال 60 دقيقة.</p>
                  <div>
                    <button className="db-btn orange" onClick={sendRequest}>إرسال الطلب</button>
                    <button className="db-btn" onClick={closeBooking}>إلغاء</button>
                  </div>
                </div>
              </section>
            )}

            {/* إرشادات */}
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

        {/* الخدمات السريعة: الضغط على كرت بيفتح فورم الصيانة */}
        <section className="db-box">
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
        <div className="board">
          {stages.map((stage) => {
            const stageJobs = jobs.filter((job) => {
              const sameStage = job.stage === stage.key;
              const sameService = service === "الكل" || job.service === service;
              return sameStage && sameService;
            });

            return (
              <div className="board-col" key={stage.key}>
                <div className="board-col-head">
                  <h3>
                    <span className={stage.dot}></span>
                    {stage.title}
                  </h3>
                  <span className="count-pill">{stageJobs.length}</span>
                </div>

                <p className="board-note">{stage.note}</p>

                {stageJobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}

                {stageJobs.length === 0 && (
                  <p className="board-empty">لا توجد طلبات في هذه المرحلة</p>
                )}
              </div>
            );
          })}
        </div>

        <div className="log-bar panel">
          <div>
            <h3>سجل العمل اليومي</h3>
            <p className="muted">
              آخر إجراء في النظام: تحديث بطاقة العمل والفاتورة NX-10418
            </p>
          </div>

          <div className="log-actions">
            <select
              className="ghost-select"
              value={service}
              onChange={(event) => setService(event.target.value)}
              aria-label="تصفية حسب نوع الخدمة"
            >
              <option value="الكل">تصفية حسب نوع الخدمة</option>
              <option value="فحص">فحص</option>
              <option value="زيت">تغيير زيت</option>
              <option value="إطارات">إطارات</option>
              <option value="تكييف">تكييف</option>
              <option value="دوري">صيانة دورية</option>
            </select>

            <a href="/customers" className="btn-red">
              + إضافة طلب جديد
            </a>
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}

export default DashboardPage;
