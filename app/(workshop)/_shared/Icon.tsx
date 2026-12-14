const symbols: Record<string, string> = {
  delete: "حذف",
  add: "+",
  warning: "⚠",
  info: "ⓘ",
  payments: "₪",
  inventory_2: "▤",
  task_alt: "✓",
  schedule: "◷",
  query_stats: "↗",
  category: "▦",
  assignment: "▥",
  add_circle: "⊕",
  power: "⏻",
  account_balance_wallet: "₪",
  fiber_new: "✦",
  calendar_today: "▣",
  speed: "◴",
};
export default function Icon({ name }: { name: string }) {
  return <span aria-hidden="true">{symbols[name] ?? "⚙"}</span>;
}
