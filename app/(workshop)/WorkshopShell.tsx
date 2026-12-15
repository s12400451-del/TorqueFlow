"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";

interface WorkshopShellProps {
  children: ReactNode;
}

export default function WorkshopShell({ children }: WorkshopShellProps) {
  const path = usePathname();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const role = localStorage.getItem("tf-role");
    if (role === "عميل") {
      location.replace("/dashboard");
      return;
    }
    if (role !== "مديرة النظام") {
      location.replace("/login");
      return;
    }
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  if (!ready) return <p role="status">جاري التحميل…</p>;

  const active =
    path === "/reports"
      ? "reports"
      : path === "/inventory"
        ? "inventory"
        : "operations";

  return (
    <>
      <SiteNav active={active} />
      <main className="page-wrap workshop">{children}</main>
      <SiteFooter />
    </>
  );
}
