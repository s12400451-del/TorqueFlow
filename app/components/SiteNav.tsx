"use client";

import Link from "next/link";
import AuthButtons from "./AuthButtons";
import { useStoredValue } from "@/hooks/useStoredValue";

type SiteNavProps = {
  active?: string;
};

const customerLinks = [
  { href: "/dashboard", label: "سياراتي وطلب صيانة" },
  { href: "/tracking", label: "تتبع الصيانة" },
  { href: "/invoices", label: "فواتيري" },
];

const managerLinks = [
  { href: "/operations", label: "لوحة العمليات" },
  { href: "/dashboard/board", label: "تدفق الصيانة" },
  { href: "/invoices", label: "الفواتير" },
  { href: "/customers", label: "العملاء" },
  { href: "/inventory", label: "المخزون" },
  { href: "/reports", label: "التقارير" },
];

function SiteNav({ active = "" }: SiteNavProps) {
  const storedRole = useStoredValue("tf-role");
  const userRole = storedRole ?? "";

  const isCustomer = userRole === "عميل";
  const isManager = userRole === "مديرة النظام";

  let homeHref = "/";
  if (isCustomer) homeHref = "/dashboard";
  else if (isManager) homeHref = "/operations";

  const links = isManager ? managerLinks : isCustomer ? customerLinks : [];

  return (
    <nav className="nav">
      <h1 className="logo">
        <Link href={homeHref}>TorqueFlow 🚘</Link>
      </h1>

      <div className="links">
        {links.map((link) => {
          const activeKey =
            link.href === "/dashboard/board" ? "dashboard/board" : link.href.slice(1);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={active === activeKey ? "active" : ""}
            >
              {link.label}
            </Link>
          );
        })}
      </div>

      <AuthButtons />
    </nav>
  );
}

export default SiteNav;
