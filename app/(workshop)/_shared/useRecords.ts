"use client";

import { useEffect, useRef, useState } from "react";
import data from "./data.json";
import { apiFetch } from "@/lib/api";

type Rows = (typeof data)["inventory"];

export default function useRecords() {
  const [rows, setRows] = useState<Rows>(() => data.inventory);
  const saveQueue = useRef(Promise.resolve());

  useEffect(() => {
    let ignore = false;

    apiFetch<Rows>("/api/inventory")
      .then((saved) => {
        if (!ignore) setRows(saved);
      })
      .catch(() => undefined);

    return () => {
      ignore = true;
    };
  }, []);

  function save(next: Rows) {
    setRows(next);
    saveQueue.current = saveQueue.current
      .then(() =>
        apiFetch<Rows>("/api/inventory", {
          method: "PUT",
          body: JSON.stringify(next),
        }),
      )
      .then((saved) => {
        setRows(saved);
      })
      .catch(() => {
        window.alert("تعذّر حفظ التعديلات.");
      });
  }

  return [rows, save] as const;
}
