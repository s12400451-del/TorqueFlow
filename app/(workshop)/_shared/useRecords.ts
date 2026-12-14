import { useState } from "react";
import data from "./data.json";

// Mounted only after the workshop layout has checked the browser session.
export default function useRecords<K extends "inventory" | "orders">(kind: K) {
  const key = "torqueflow-" + kind;
  type Rows = (typeof data)[K];
  const [rows, setRows] = useState<Rows>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) ?? "null");
      if (
        Array.isArray(saved) &&
        saved.every(
          (row) =>
            row &&
            Object.entries(data[kind][0]).every(
              ([field, value]) => typeof row[field] === typeof value,
            ),
        )
      )
        return saved as Rows;
    } catch {
      /* Fall back to demo records if storage is unavailable. */
    }
    return data[kind];
  });
  function save(next: Rows) {
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setRows(next);
    } catch {
      window.alert("تعذّر حفظ التعديلات في المتصفح.");
    }
  }
  return [rows, save] as const;
}
