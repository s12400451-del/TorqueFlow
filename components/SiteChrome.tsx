"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useStoredValue } from "@/hooks/useStoredValue";

interface SiteChromeProps {
  children: ReactNode;
}

const publicRoutes = ["/", "/about"];

function SiteChrome({ children }: SiteChromeProps) {
  const pathname = usePathname();
  const router = useRouter();
  const storedRole = useStoredValue("tf-role");
  const isPublicPage = publicRoutes.includes(pathname);

  useEffect(() => {
    if (!isPublicPage) return;
    if (storedRole === "عميل") {
      router.replace("/dashboard");
    } else if (storedRole === "مديرة النظام") {
      router.replace("/operations");
    }
  }, [isPublicPage, router, storedRole]);

  if (!isPublicPage) {
    return <>{children}</>;
  }

  return (
    <>
      <Navbar />
      <div className="public-shell">{children}</div>
      <Footer />
    </>
  );
}

export default SiteChrome;
