"use client";

/* eslint-disable @next/next/no-html-link-for-pages -- plain links are used across the project */
import { useEffect, useState } from "react";
import AuthButtons from "./AuthButtons";

type SiteNavProps = {
  active: string;
};

function SiteNav({ active }: SiteNavProps) {
  const [userRole, setUserRole] = useState("");

  useEffect(() => {
    const role = window.localStorage.getItem("tf-role");
    if (role !== null) {
      setUserRole(role);
    }
  }, []);

  const isCustomer = userRole === "عميل";
  const isManager = userRole === "مديرة النظام";

  return (
    <nav className="nav">
      <h1 className="logo">TorqueFlow 🚘</h1>

      <div className="links">
        <a href="/" className={active === "home" ? "active" : ""}>
          الرئيسية
        </a>
        <a href="/dashboard" className={active === "dashboard" ? "active" : ""}>
          لوحة التحكم
        </a>
        <a href="/tracking" className={active === "tracking" ? "active" : ""}>
          تتبع الصيانة
        </a>
        <a href="/invoices" className={active === "invoices" ? "active" : ""}>
          الفواتير
        </a>
        <a
          href="/my-invoices"
          className={active === "my-invoices" ? "active" : ""}
        >
          سجل الفواتير
        </a>
        <a
          href="/customers"
          className={active === "customers" ? "active" : ""}
        >
          {isCustomer ? "ملفي" : "دليل العملاء"}
        </a>
        {isManager && (
          <a
            href="/my-dashboard"
            className={active === "my-dashboard" ? "active" : ""}
          >
            لوحة الصيانة
          </a>
        )}
      </div>

      <AuthButtons />
    </nav>
  );
}

export default SiteNav;
