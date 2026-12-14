"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import SiteNav from "../components/SiteNav";
import AdminBar from "../components/AdminBar";
import SiteFooter from "../components/SiteFooter";
import "./workshop.css";

export default function WorkshopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const path = usePathname();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const role = localStorage.getItem("tf-role");
    if (role === "عميل") {
      location.replace("/my-invoices");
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
      <AdminBar active={active} />
      <main className="page-wrap workshop">{children}</main>
      <SiteFooter />
    </>
  );
}
