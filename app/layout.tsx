import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import SiteChrome from "@/components/SiteChrome";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TorqueFlow | مركز خدمات وصيانة المركبات",
  description:
    "منصة إدارة صيانة المركبات: لوحة التحكم، سجل الفواتير، ودليل العملاء.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl" data-scroll-behavior="smooth">
      <body className={cairo.variable}>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
