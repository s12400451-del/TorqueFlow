"use client";

/* eslint-disable @next/next/no-html-link-for-pages -- plain links are used across the project */
import { useEffect, useState } from "react";

type SiteNavProps = {
  active: string;
};

function SiteNav({ active }: SiteNavProps) {
  const [userRole, setUserRole] = useState("غير مسجل");

  useEffect(() => {
    const role = window.localStorage.getItem("tf-role");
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
    <nav className="nav">
      <h1 className="logo">TorqueFlow 🚘</h1>

      <div className="links">
        <a href="/">الرئيسية</a>
        {!isCustomer && (
          <a href="/dashboard" className={active === "dashboard" ? "active" : ""}>
            لوحة التحكم
          </a>
        )}
        <a href="/invoices" className={active === "invoices" ? "active" : ""}>
          {isCustomer ? "فواتيري" : "الفواتير"}
        </a>
        <a href="/customers" className={active === "customers" ? "active" : ""}>
          {isCustomer ? "ملفي" : "دليل العملاء"}
        </a>
      </div>

      <div className="btns">
        <a href="/login" onClick={logout}>خروج</a>
        <a href={isCustomer ? "/invoices" : "/dashboard"} className="red">
          {isCustomer ? "فواتيري" : "لوحة التحكم"}
        </a>
      </div>
    </nav>
  );
}

export default SiteNav;
