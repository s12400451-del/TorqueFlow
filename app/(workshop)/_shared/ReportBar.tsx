import React from "react";

export default function ReportBar({
  label,
  value,
  percent,
  color,
  note,
}: {
  label: string;
  value: string | number;
  percent: number;
  color: string;
  note?: string;
}) {
  return (
    <div className="mb-5">
      <div className="flex justify-between items-center gap-3 mb-2">
        <div>
          <p className="font-semibold">{label}</p>
          {note && <p className="text-xs text-muted">{note}</p>}
        </div>
        <strong className="whitespace-nowrap">{value}</strong>
      </div>
      <div className="h-2.5 bg-soft rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${color}`}
          style={{ width: percent + "%" }}
        />
      </div>
      <p className="text-xs text-muted mt-1" dir="ltr">
        {percent.toFixed(1)}%
      </p>
    </div>
  );
}
