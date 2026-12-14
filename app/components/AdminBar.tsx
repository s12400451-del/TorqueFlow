"use client";

/* eslint-disable @next/next/no-html-link-for-pages -- plain links are used across the project */
import { useEffect, useState } from "react";

type AdminBarProps = {
  active: "dashboard" | "invoices" | "customers" | "operations" | "inventory" | "reports";
};

function AdminBar({ active }: AdminBarProps) {
  const [userName, setUserName] = useState("زائر");
  const [userRole, setUserRole] = useState("غير مسجل");

  useEffect(() => {
    const name = window.localStorage.getItem("tf-name");
    const role = window.localStorage.getItem("tf-role");
    if (name !== null) {
      setUserName(name);
    }
    if (role !== null) {
      setUserRole(role);
    }
  }, []);

  function logout() {
    window.localStorage.removeItem("tf-name");
    window.localStorage.removeItem("tf-role");
  }

  const isCustomer = userRole === "عميل";

  return (
    <div className="admin-bar">
      <div className="admin-bar-inner">
        <div className="admin-tabs">
          {!isCustomer && (
            <a
              href="/dashboard"
              className={active === "dashboard" ? "admin-tab active" : "admin-tab"}
            >
              لوحة التحكم
            </a>
          )}
          <a
            href="/invoices"
            className={active === "invoices" ? "admin-tab active" : "admin-tab"}
          >
            {isCustomer ? "فواتيري" : "الفواتير"}
          </a>
          <a
            href="/customers"
            className={active === "customers" ? "admin-tab active" : "admin-tab"}
          >
            {isCustomer ? "ملفي" : "دليل العملاء"}
          </a>
          {!isCustomer && [
            ["dashboard/board", "تدفق الصيانة"],
            ["operations", "العمليات"],
            ["inventory", "المخزون"],
            ["reports", "التقارير"],
          ].map(([route, label]) => (
            <a key={route} href={`/${route}`}
              className={active === route ? "admin-tab active" : "admin-tab"}>
              {label}
            </a>
          ))}
        </div>

        <div className="admin-user">
          <span className="admin-avatar">{userName[0]}</span>
          <span className="admin-user-text">
            <strong>{userName}</strong>
            <small>{userRole}</small>
          </span>
          <a href="/login" className="admin-logout" onClick={logout}>
            خروج
          </a>
        </div>
      </div>
    </div>
  );
}

export default AdminBar;
