"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function MyDashboardRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/dashboard/board");
  }, [router]);

  return <p role="status">جاري التحويل…</p>;
}
