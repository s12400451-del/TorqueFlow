// Demo service prices
export const servicePrices: Record<string, number> = {
  "باقة الزيوت الفائقة": 120,
  "نظام الفرامل والسلامة": 150,
  "تشخيص إلكتروني OBD-II": 90,
  "صيانة التكييف المركزي": 200,
};

// Ordered request statuses (the first is the initial status set by the dashboard)
export const statusList = [
  "قيد المراجعة",
  "فحص",
  "إصلاح",
  "جاهزة",
  "تم التسليم",
];
