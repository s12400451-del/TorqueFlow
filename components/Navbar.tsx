"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AuthButtons from "@/app/components/AuthButtons";

interface NavItem {
  label: string;
  href: string;
  isActive: (pathname: string) => boolean;
}

function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const isMenuOpen = openPath === pathname;

  const servicesHref = pathname === "/" ? "#services" : "/#services";
  const contactHref = pathname === "/" ? "#contact" : "/#contact";

  const items: NavItem[] = [
    { label: "الرئيسية", href: "/", isActive: (path) => path === "/" },
    { label: "خدماتنا", href: servicesHref, isActive: () => false },
    { label: "من نحن", href: "/about", isActive: (path) => path === "/about" },
    { label: "تواصل معنا", href: contactHref, isActive: () => false },
  ];

  function closeMenu() {
    setOpenPath(null);
  }

  return (
    <header className="site-header">
      <nav className="nav" aria-label="القائمة الرئيسية">
        <div className="nav-brand">
          <h1 className="logo">
            <Link href="/" onClick={closeMenu}>
              TorqueFlow 🚘
            </Link>
          </h1>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={isMenuOpen}
            aria-controls="primary-menu"
            aria-label={isMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
            onClick={() => setOpenPath(isMenuOpen ? null : pathname)}
          >
            {isMenuOpen ? "✕" : "☰"}
          </button>
        </div>

        <div
          id="primary-menu"
          className={isMenuOpen ? "links nav-links-open" : "links"}
        >
          {items.map((item) => {
            const active = item.isActive(pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={active ? "active" : ""}
                aria-current={active ? "page" : undefined}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <AuthButtons />
      </nav>
    </header>
  );
}

export default Navbar;
