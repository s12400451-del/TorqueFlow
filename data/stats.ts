import type { Stat } from "@/types";

export const heroStats: Stat[] = [
  {
    icon: "👁️",
    value: "100%",
    label: "الشفافية الكاملة بالتكلفة",
  },
  {
    icon: "📋",
    value: "40+",
    label: "نقطة فحص ميكانيكي",
  },
  {
    icon: "🛡️",
    value: "ضمان",
    label: "شامل الصيانة والقطع",
    highlight: true,
  },
  {
    icon: "⚡",
    value: "مباشر",
    label: "تحديث فوري لكل أمر",
  },
];

export const aboutStats: Stat[] = [
  { value: "100%", label: "فحص إلكتروني رقمي" },
  { value: "14K+", label: "مركبة تم فحصها" },
  { value: "Zero", label: "تكاليف مخفية" },
  { value: "100%", label: "قطع غيار أصلية موثقة برقم القطعة" },
];
