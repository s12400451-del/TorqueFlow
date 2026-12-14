"use client";
import data from "../_shared/data.json";
import React, { useState } from "react";
import StatCard from "../_shared/StatCard";
import ReportBar from "../_shared/ReportBar";
import Icon from "../_shared/Icon";

const statuses = ["جديد", "فحص", "إصلاح", "جاهزة", "تم التسليم"];
const notes = [
  "بانتظار بدء المعاينة الأولية",
  "تحت التشخيص الفني وتحديد القطع",
  "الأعمال الميكانيكية والكهربائية قيد التنفيذ",
  "تم اختبار الجودة وبانتظار استلام العميل",
  "إغلاق التقرير الفني وتسليم المركبة",
];
const colors = [
  "bg-blue-500",
  "bg-yellow-500",
  "bg-orange",
  "bg-green-500",
  "bg-green-700",
];
const services = [
  "تغيير زيت وفلاتر",
  "فحص فرامل ودسكات",
  "فحص كمبيوتر وبرمجة OBD",
  "صيانة تكييف وتعبئة غاز",
  "موازنة وترصيص إطارات",
];

export default function Reports() {
  const reports = data.reports;
  const [period, setPeriod] = useState(0);
  const report = reports[period];
  const totalOrders = report.counts.reduce((sum, count) => sum + count, 0);
  const revenue = report.revenue.reduce((sum, value) => sum + value, 0);
  const totalServices = report.services.reduce((sum, value) => sum + value, 0);
  const completed = report.counts[3] + report.counts[4];
  const completion = ((completed / totalOrders) * 100).toFixed(1);
  const serviceRows = services.map((name, index) => ({
    name,
    count: report.services[index],
    revenue: report.revenue[index],
  }));
  const byRevenue = [...serviceRows].sort((a, b) => b.revenue - a.revenue);
  const byCount = [...serviceRows].sort((a, b) => b.count - a.count);

  return (
    <div className="space-y-6">
      <section className="card flex flex-wrap justify-between items-end gap-4">
        <div>
          <p className="text-accent font-semibold mb-2">
            <Icon name="query_stats" /> نظام تورك فلو الهندسي | وحدة تحليلات
            الأداء
          </p>
          <h1 className="font-bold text-2xl md:text-3xl">
            التقارير والإحصائيات التشغيلية
          </h1>
          <p className="text-muted mt-2">
            رصد تدفق أوامر الشغل، الخدمات الأكثر طلباً، وتوزيع الإيرادات المحققة.
          </p>
        </div>
        <div className="flex flex-wrap gap-1 bg-panel p-1 rounded-lg">
          {reports.map((item, index) => (
            <button
              key={item.period}
              className={`rounded-lg px-3 py-2 ${period === index ? "bg-accent text-white" : "text-muted"}`}
              onClick={() => setPeriod(index)}
            >
              {item.period}
            </button>
          ))}
        </div>
      </section>
      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
          note="محققة من 5 خدمات رئيسية"
        />
        <StatCard
          title="نسبة إنجاز الطلبات"
          value={completion + "%"}
          icon="task_alt"
          note={completed + " طلب مكتمل (جاهز / مسلّم)"}
        />
        <StatCard
          title="جاهزية منصات الفحص"
          value="98.2%"
          icon="precision_manufacturing"
          note="قيمة تجريبية ثابتة"
        />
      </section>
      <div className="grid lg:grid-cols-2 gap-6">
        <section className="card">
          <p className="text-xs text-accent mb-2">مراحل التدفق الهندسي</p>
          <h2 className="text-xl font-bold mb-2">
            الطلبات حسب الحالة (المراحل الخمس)
          </h2>
          <p className="text-muted mb-5">
            توزيع المركبات على مسار الصيانة. مجموع الطلبات: {totalOrders}
          </p>
          {statuses.map((status, index) => (
            <ReportBar
              key={status}
              label={status}
              note={notes[index]}
              value={report.counts[index]}
              percent={(report.counts[index] / totalOrders) * 100}
              color={colors[index]}
            />
          ))}
        </section>
        <section className="card">
          <p className="text-xs text-accent mb-2">الطلب التشغيلي</p>
          <h2 className="text-xl font-bold mb-2">أكثر الخدمات طلباً</h2>
          <p className="text-muted mb-5">
            الخدمات الخمس الأكثر تكراراً في بطاقات الصيانة.
          </p>
          {byCount.map((item) => (
            <ReportBar
              key={item.name}
              label={item.name}
              value={item.count + " طلب"}
              percent={(item.count / totalServices) * 100}
              color="bg-orange"
            />
          ))}
          <p className="bg-panel rounded-lg p-3 font-semibold">
            مجموع طلبات أفضل 5 خدمات: {totalServices} خدمة
          </p>
        </section>
      </div>
      <section className="card">
        <p className="text-xs text-accent mb-2">الأداء المالي المباشر</p>
        <h2 className="font-bold text-xl mb-2">
          <Icon name="account_balance_wallet" /> الإيراد لكل خدمة (₪)
        </h2>
        <p className="text-muted mb-5">
          الدخل المالي الإجمالي المحقق من كل باقة صيانة.
        </p>
        {byRevenue.map((item) => (
          <ReportBar
            key={item.name}
            label={item.name}
            value={item.revenue.toLocaleString("en-US") + " ₪"}
            percent={(item.revenue / revenue) * 100}
            color="bg-ink"
          />
        ))}
        <p className="bg-panel rounded-lg p-4 font-bold">
          المجموع المالي للأقسام المحددة: {revenue.toLocaleString("en-US")} ₪
        </p>
      </section>
      <p className="text-xs text-muted">
        التقارير مبنية على بيانات تجريبية مجمعة لكل فترة، وليست تقارير مالية
        حية.
      </p>
    </div>
  );
}
