"use client";

import { useEffect, useState } from "react";
import SiteNav from "../../components/SiteNav";
import AdminBar from "../../components/AdminBar";
import SiteFooter from "../../components/SiteFooter";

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
      window.location.href = "/my-invoices";
      return;
    }
    if (role !== "مديرة النظام") {
      window.location.href = "/login";
    }
  }, []);

  return (
    <>
      <SiteNav active="dashboard" />
      <AdminBar active="dashboard/board" />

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
