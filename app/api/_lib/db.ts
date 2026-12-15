import type { Car, MaintenanceRequest } from "@/types";
import seed from "../../(workshop)/_shared/data.json";

export type InventoryItem = (typeof seed.inventory)[number];

type Db = {
  cars: Car[];
  requests: MaintenanceRequest[];
  inventory: InventoryItem[];
};

const globalForDb = globalThis as unknown as {
  __torqueflowDb?: Db;
};

export function getDb(): Db {
  globalForDb.__torqueflowDb ??= {
    cars: [],
    requests: [],
    inventory: structuredClone(seed.inventory),
  };

  return globalForDb.__torqueflowDb;
}

export function nextNumericId(items: { id: number }[]): number {
  return items.reduce((max, item) => Math.max(max, item.id), 0) + 1;
}
