import type { Stat } from "@/types";

interface StatCardProps {
  stat: Stat;
  variant?: "hero" | "about";
}

function StatCard({ stat, variant = "hero" }: StatCardProps) {
  if (variant === "about") {
    return (
      <div className="stat-box">
        <h3>{stat.value}</h3>
        <p>{stat.label}</p>
      </div>
    );
  }

  return (
    <div className={stat.highlight ? "stat-card highlight-card" : "stat-card"}>
      <span className="accent">{stat.icon}</span>
      <h3>{stat.value}</h3>
      <p>{stat.label}</p>
    </div>
  );
}

export default StatCard;
