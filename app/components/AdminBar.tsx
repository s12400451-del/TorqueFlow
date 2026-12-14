"use client";

/* eslint-disable @next/next/no-html-link-for-pages -- plain links are used across the project */

type AdminBarProps = {
  active:
    | "dashboard"
    | "dashboard/board"
    | "invoices"
    | "customers"
    | "operations"
    | "inventory"
    | "reports"
    | "my-dashboard"
    | "my-invoices";
};

const tabs: { route: string; label: string }[] = [
  { route: "dashboard", label: "لوحة التحكم" },
  { route: "dashboard/board", label: "تدفق الصيانة" },
  { route: "operations", label: "العمليات" },
  { route: "inventory", label: "المخزون" },
  { route: "reports", label: "التقارير" },
  { route: "invoices", label: "الفواتير" },
  { route: "customers", label: "دليل العملاء" },
  { route: "my-dashboard", label: "لوحة الصيانة" },
];

function AdminBar({ active }: AdminBarProps) {
  return (
    <div className="admin-bar">
      <div className="admin-bar-inner">
        <div className="admin-tabs">
          {tabs.map((tab) => (
            <a
              key={tab.route}
              href={"/" + tab.route}
              className={
                active === tab.route ? "admin-tab active" : "admin-tab"
              }
            >
              {tab.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminBar;
