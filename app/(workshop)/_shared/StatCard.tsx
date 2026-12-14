import React from "react";
import Icon from "./Icon";

export default function StatCard({
  title,
  value,
  icon,
  note,
  alert = false,
}: {
  title: string;
  value: string | number;
  icon: string;
  note?: string;
  alert?: boolean;
}) {
  return (
    <div
      className={`rounded-xl p-4 shadow-sm ${alert ? "bg-warning" : "bg-white"}`}
    >
      <div className="flex items-center justify-between gap-3 text-muted">
        <span>{title}</span>
        <span
          className={`rounded-lg p-2 ${alert ? "bg-danger text-white" : "bg-soft text-accent"}`}
        >
          <Icon name={icon} />
        </span>
      </div>
      <p
        className={`text-3xl font-bold mt-2 ${alert ? "text-danger" : "text-ink"}`}
      >
        {value}
      </p>
      {note && <p className="text-xs mt-2 text-muted">{note}</p>}
    </div>
  );
}
