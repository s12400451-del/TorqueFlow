import React from "react";
import Icon from "./Icon";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: string;
  note?: string;
  alert?: boolean;
}

export default function StatCard({
  title,
  value,
  icon,
  note,
  alert = false,
}: StatCardProps) {
  return (
    <div className={alert ? "ws-stat-card alert" : "ws-stat-card"}>
      <div className="ws-stat-head">
        <span>{title}</span>
        <span className={alert ? "ws-stat-icon alert" : "ws-stat-icon"}>
          <Icon name={icon} />
        </span>
      </div>
      <p className="ws-stat-value">{value}</p>
      {note && <p className="ws-stat-note">{note}</p>}
    </div>
  );
}
