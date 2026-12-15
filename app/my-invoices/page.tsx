"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function MyInvoicesRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/invoices");
  }, [router]);

  return <p role="status">جاري التحويل…</p>;
}
