"use client";

import { useState, useEffect } from "react";
import "./dashboard.css";
import type { Car, MaintenanceRequest } from "../types";
import SiteNav from "../components/SiteNav";
import AdminBar from "../components/AdminBar";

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
  owner: "أحمد منصور",
};

export default function DashboardPage() {
  // ===== البيانات الأساسية =====
  const [cars, setCars] = useState<Car[]>([]);
  const [requests, setRequests] = useState<MaintenanceRequest[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [userName, setUserName] = useState("");
  const [userRole, setUserRole] = useState("");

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
    const name = localStorage.getItem("tf-name");
    const role = localStorage.getItem("tf-role");
    if (role !== "عميل" && role !== "مديرة النظام") {
      window.location.href = "/login";
      return;
    }
    setUserName(name || "");
    setUserRole(role);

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
      owner: userName,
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
    if (visibleCars.length === 0) {
      setMessage("أضف سيارة أولاً قبل طلب الصيانة");
      return;
    }
    setBookingCarId(bookingCarId ?? visibleCars[0].id);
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
      owner: userName,
      paid: false,
    };

    setRequests([...requests, newRequest]);
    closeBooking();
    setMessage("تم إرسال الطلب، سيتم تأكيد الموعد خلال 60 دقيقة");
  }

  // السيارة اللي عم نحجزلها (إذا في وحدة)
  const bookingCar = visibleCars.find((car) => car.id === bookingCarId);
  let activeRequests = 0;
  for (const request of visibleRequests) {
    if (request.status !== "تم التسليم") {
      activeRequests = activeRequests + 1;
    }
  }

  return (
    <>
      <SiteNav active="dashboard" />
      {userRole === "مديرة النظام" && <AdminBar active="dashboard" />}

      <main className="db-page">

        {/* 1. الترحيب والإحصائيات */}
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
              <small className="db-pill">{visibleCars.length} مركبة مسجلة</small>
            </div>

            {message && <p className="db-success">{message}</p>}

            {/* إذا ما في سيارات */}
            {visibleCars.length === 0 && (
              <section className="db-box db-empty">
                <h3>ما عندك سيارات مسجلة</h3>
                <p className="db-gray">أضف سيارتك من النموذج على اليمين.</p>
              </section>
            )}

            {/* كرت لكل سيارة */}
            {visibleCars.map((car) => {
              // طلبات هالسيارة بس
              const carRequests = visibleRequests.filter((request) => request.carId === car.id);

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
                    <img src="/images/customer-car.jpg" alt={car.model} />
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