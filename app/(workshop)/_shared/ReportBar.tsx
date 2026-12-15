import React from "react";

interface ReportBarProps {
  label: string;
  value: string | number;
  percent: number;
  color: string;
  note?: string;
}

export default function ReportBar({
  label,
  value,
  percent,
  color,
  note,
}: ReportBarProps) {
  return (
    <div className="ws-bar-row">
      <div className="ws-bar-head">
        <div>
          <p className="ws-bar-label">{label}</p>
          {note && <p className="ws-bar-note">{note}</p>}
        </div>
        <strong className="ws-bar-value">{value}</strong>
      </div>
      <div className="ws-bar-track">
        <div
          className={`ws-bar-fill ${color}`}
          style={{ width: percent + "%" }}
        />
      </div>
      <p className="ws-bar-percent" dir="ltr">
        {percent.toFixed(1)}%
      </p>
    </div>
  );
}
