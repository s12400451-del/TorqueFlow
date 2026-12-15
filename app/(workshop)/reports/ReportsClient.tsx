"use client";
import { useCallback, useEffect, useState } from "react";
import type { Car, MaintenanceRequest } from "@/types";
import { servicePrices, statusList } from "../../services";
import StatCard from "../_shared/StatCard";
import ReportBar from "../_shared/ReportBar";
import Icon from "../_shared/Icon";

const statusNotes = [
  "بانتظار بدء المعاينة الأولية",
  "تحت التشخيص الفني وتحديد القطع",
  "الأعمال الميكانيكية والكهربائية قيد التنفيذ",
  "تم اختبار الجودة وبانتظار استلام العميل",
  "إغلاق التقرير الفني وتسليم المركبة",
];
const colors = [
  "ws-bar-blue",
  "ws-bar-yellow",
  "ws-bar-orange",
  "ws-bar-green",
  "ws-bar-green-dark",
];

export default function Reports() {
  const [cars, setCars] = useState<Car[]>([]);
  const [requests, setRequests] = useState<MaintenanceRequest[]>([]);

  const loadData = useCallback(() => {
    const savedCars = window.localStorage.getItem("cars");
    const savedRequests = window.localStorage.getItem("requests");
    setCars(savedCars ? JSON.parse(savedCars) : []);
    setRequests(savedRequests ? JSON.parse(savedRequests) : []);
  }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(loadData);
    window.addEventListener("storage", loadData);
    window.addEventListener("tf-storage-change", loadData);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("storage", loadData);
      window.removeEventListener("tf-storage-change", loadData);
    };
  }, [loadData]);

  const totalOrders = requests.length;
  const counts = statusList.map(
    (status) => requests.filter((request) => request.status === status).length,
  );
  const completed = counts[3] + counts[4];
  const completion = totalOrders > 0 ? ((completed / totalOrders) * 100).toFixed(1) : "0";
  const deliveredStatus = statusList[statusList.length - 1];
  const deliveredRequests = requests.filter(
    (request) => request.status === deliveredStatus,
  );
  const revenue = deliveredRequests.reduce(
    (sum, request) => sum + (servicePrices[request.service] ?? 0),
    0,
  );

  const serviceNames = Object.keys(servicePrices);
  const serviceRows = serviceNames.map((name) => {
    const serviceRequests = requests.filter((request) => request.service === name);
    const serviceDelivered = deliveredRequests.filter(
      (request) => request.service === name,
    );
    return {
      name,
      count: serviceRequests.length,
      revenue: serviceDelivered.reduce(
        (sum, request) => sum + (servicePrices[request.service] ?? 0),
        0,
      ),
    };
  });
  const totalServices = serviceRows.reduce((sum, item) => sum + item.count, 0);
  const byRevenue = [...serviceRows].sort((a, b) => b.revenue - a.revenue);
  const byCount = [...serviceRows].sort((a, b) => b.count - a.count);

  return (
    <div className="ws-stack">
      <p className="step-hint">
        ملخص أعداد الطلبات ونسب الإنجاز والإيرادات من بيانات النظام الحقيقية.
      </p>
      <section className="card ws-card-head">
        <div>
          <p className="ws-kicker">
            <Icon name="query_stats" /> نظام تورك فلو الهندسي | وحدة تحليلات
            الأداء
          </p>
          <h1 className="ws-title">التقارير والإحصائيات التشغيلية</h1>
          <p className="ws-subtitle">
            رصد تدفق أوامر الشغل، الخدمات الأكثر طلباً، وتوزيع الإيرادات المحققة.
          </p>
        </div>
      </section>
      <section className="ws-grid-4">
        <StatCard
          title="إجمالي أوامر الشغل"
          value={totalOrders}
          icon="assignment"
          note="أمر عمل"
        />
        <StatCard
          title="إجمالي الإيرادات"
          value={revenue.toLocaleString("en-US") + " ₪"}
          icon="payments"
          note="من الطلبات المسلمة"
        />
        <StatCard
          title="نسبة إنجاز الطلبات"
          value={completion + "%"}
          icon="task_alt"
          note={completed + " طلب مكتمل (جاهز / مسلّم)"}
        />
        <StatCard
          title="المركبات المسجلة"
          value={cars.length}
          icon="directions_car"
          note="مركبة في النظام"
        />
      </section>
      <div className="ws-grid-2">
        <section className="card">
          <p className="ws-report-kicker">مراحل التدفق الهندسي</p>
          <h2 className="ws-report-title">
            الطلبات حسب الحالة (المراحل الخمس)
          </h2>
          <p className="ws-report-lead">
            توزيع المركبات على مسار الصيانة. مجموع الطلبات: {totalOrders}
          </p>
          {statusList.map((status, index) => (
            <ReportBar
              key={status}
              label={status}
              note={statusNotes[index]}
              value={counts[index]}
              percent={totalOrders > 0 ? (counts[index] / totalOrders) * 100 : 0}
              color={colors[index]}
            />
          ))}
        </section>
        <section className="card">
          <p className="ws-report-kicker">الطلب التشغيلي</p>
          <h2 className="ws-report-title">أكثر الخدمات طلباً</h2>
          <p className="ws-report-lead">
            توزيع الطلبات حسب نوع الخدمة.
          </p>
          {byCount.map((item) => (
            <ReportBar
              key={item.name}
              label={item.name}
              value={item.count + " طلب"}
              percent={
                totalServices > 0 ? (item.count / totalServices) * 100 : 0
              }
              color="ws-bar-orange"
            />
          ))}
          <p className="ws-summary">
            مجموع طلبات الخدمات: {totalServices} طلب
          </p>
        </section>
      </div>
      <section className="card">
        <p className="ws-report-kicker">الأداء المالي المباشر</p>
        <h2 className="ws-report-title">
          <Icon name="account_balance_wallet" /> الإيراد لكل خدمة (₪)
        </h2>
        <p className="ws-report-lead">
          الدخل المالي الإجمالي المحقق من الطلبات المسلمة لكل خدمة.
        </p>
        {byRevenue.map((item) => (
          <ReportBar
            key={item.name}
            label={item.name}
            value={item.revenue.toLocaleString("en-US") + " ₪"}
            percent={revenue > 0 ? (item.revenue / revenue) * 100 : 0}
            color="ws-bar-ink"
          />
        ))}
        <p className="ws-summary-lg">
          المجموع المالي للطلبات المسلمة: {revenue.toLocaleString("en-US")} ₪
        </p>
      </section>
      <p className="ws-footnote-xs">
        التقارير مبنية على طلبات الصيانة الحقيقية المسجلة في النظام.
      </p>
    </div>
  );
}
