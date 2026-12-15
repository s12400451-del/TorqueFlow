"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import SiteNav from "../../components/SiteNav";
import SiteFooter from "../../components/SiteFooter";
import type { Car, MaintenanceRequest } from "@/types";
import { apiFetch } from "@/lib/api";
import { servicePrices, statusList } from "../../services";

type Stage = "new" | "inspection" | "repair" | "ready" | "delivered";

type Job = {
  id: string;
  requestId: number;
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
  onAction: (job: Job) => void | Promise<void>;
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

const stageKeys: Stage[] = ["new", "inspection", "repair", "ready", "delivered"];

const stageBadges: Record<Stage, string> = {
  new: "جديد",
  inspection: "فحص",
  repair: "قيد التنفيذ",
  ready: "مكتمل",
  delivered: "تم التسليم",
};

const stageProgress: Record<Stage, number> = {
  new: 0,
  inspection: 65,
  repair: 40,
  ready: 0,
  delivered: 0,
};

function getStage(status: string): Stage {
  const index = statusList.indexOf(status);
  return index >= 0 ? stageKeys[index] : "new";
}

function formatDate(date: string) {
  const parts = date.split("-");
  if (parts.length !== 3) return date;
  return parts[2] + "/" + parts[1] + "/" + parts[0];
}

function actionLabel(stage: Stage) {
  if (stage === "new") {
    return "بدء الفحص";
  }
  if (stage === "inspection") {
    return "بدء الإصلاح";
  }
  if (stage === "repair") {
    return "جاهزة للتسليم";
  }
  if (stage === "ready") {
    return "تأكيد التسليم";
  }
  return "عرض الفاتورة";
}

function JobCard({ job, onAction }: JobCardProps) {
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
        onClick={() => { void onAction(job); }}
      >
        {actionLabel(job.stage)}
      </button>
    </div>
  );
}

function DashboardPage() {
  const router = useRouter();
  const [cars, setCars] = useState<Car[]>([]);
  const [requests, setRequests] = useState<MaintenanceRequest[]>([]);
  const [service, setService] = useState("الكل");
  const [loaded, setLoaded] = useState(false);

  const loadData = useCallback(async () => {
    const role = window.localStorage.getItem("tf-role");
    if (role === "عميل") {
      router.replace("/dashboard");
      return;
    }
    if (role !== "مديرة النظام") {
      router.replace("/login");
      return;
    }

    try {
      const [carsData, requestsData] = await Promise.all([
        apiFetch<Car[]>("/api/cars"),
        apiFetch<MaintenanceRequest[]>("/api/requests"),
      ]);
      setCars(carsData);
      setRequests(requestsData);
    } catch {
      setCars([]);
      setRequests([]);
    }
    setLoaded(true);
  }, [router]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      void loadData();
    });
    return () => cancelAnimationFrame(frame);
  }, [loadData]);

  async function handleJobAction(job: Job) {
    if (window.localStorage.getItem("tf-role") !== "مديرة النظام") return;

    if (job.stage === "delivered") {
      router.push("/invoices");
      return;
    }

    const stageIndex = stageKeys.indexOf(job.stage);
    const nextStatus = statusList[stageIndex + 1];
    if (!nextStatus) return;

    try {
      const updated = await apiFetch<MaintenanceRequest>(
        `/api/requests/${job.requestId}`,
        {
          method: "PATCH",
          body: JSON.stringify({ status: nextStatus }),
        },
      );

      setRequests((current) =>
        current.map((request) =>
          request.id === job.requestId ? updated : request,
        ),
      );
    } catch (error) {
      window.alert(
        error instanceof Error ? error.message : "تعذر تحديث حالة الطلب.",
      );
    }
  }

  const jobs: Job[] = loaded
    ? [...requests]
        .sort((a, b) => b.id - a.id)
        .map((request) => {
          const stage = getStage(request.status);
          const car = cars.find((item) => item.id === request.carId);
          return {
            id: "NX-" + String(request.id).padStart(4, "0"),
            requestId: request.id,
            stage,
            service: request.service,
            title: request.service,
            customer: request.owner || "أحمد منصور",
            car: car
              ? `${car.brand} ${car.model} (${car.year})`
              : "مركبة محذوفة",
            time: formatDate(request.date),
            price: servicePrices[request.service] ?? 0,
            badge: stageBadges[stage],
            progress: stageProgress[stage],
            hot: stage === "repair",
          };
        })
    : [];

  const serviceOptions = Array.from(new Set(jobs.map((job) => job.service)));
  const completedCount = jobs.filter(
    (job) => job.stage === "ready" || job.stage === "delivered"
  ).length;
  const completionRate =
    jobs.length > 0 ? ((completedCount / jobs.length) * 100).toFixed(1) : "0";
  const latestJob = jobs[0];

  return (
    <>
      <SiteNav active="dashboard/board" />

      <main className="page-wrap">
        <p className="step-hint">
          الخطوة 2: انقل الطلب بين المراحل حتى التسليم.
        </p>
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
              <strong>{loaded ? cars.length : 0} مركبة</strong>
            </div>
            <div>
              <span className="head-label">معدل الإنجاز</span>
              <strong className="accent">{completionRate}%</strong>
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
                  <JobCard key={job.id} job={job} onAction={handleJobAction} />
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
              {latestJob
                ? `أحدث طلب مسجل في النظام: ${latestJob.id}`
                : "لا توجد طلبات صيانة حتى الآن"}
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
              {serviceOptions.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>

          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}

export default DashboardPage;
