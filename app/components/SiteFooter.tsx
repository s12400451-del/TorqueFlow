"use client";

import { useEffect, useState } from "react";

function SiteFooter() {
  const [userRole, setUserRole] = useState("غير مسجل");

  useEffect(() => {
    const role = window.localStorage.getItem("tf-role");
    if (role !== null) {
      setUserRole(role);
    }
  }, []);

  const isCustomer = userRole === "عميل";

  return (
    <footer>
      <h2>TorqueFlow 🚘</h2>
      <p>
        جميع الحقوق محفوظة © 2026 تورك فلو - المركز المتكامل لصيانة وخدمة
        المركبات.
      </p>
      <div className="footer-links">
        <a href="/cars">عن المركز</a>
        {isCustomer ? (
          <a href="/my-invoices">فواتيري</a>
        ) : (
          <a href="/dashboard">لوحة التحكم</a>
        )}
      </div>
    </footer>
  );
}

export default SiteFooter;
