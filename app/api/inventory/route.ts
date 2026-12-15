import { connection } from "next/server";
import { getDb, type InventoryItem } from "../_lib/db";
import { errorResponse } from "../_lib/http";

function isInventoryItem(value: unknown): value is InventoryItem {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Record<string, unknown>;

  return (
    typeof item.id === "string" &&
    item.id.trim() !== "" &&
    typeof item.name === "string" &&
    item.name.trim() !== "" &&
    typeof item.icon === "string" &&
    typeof item.quantity === "number" &&
    Number.isSafeInteger(item.quantity) &&
    item.quantity >= 0 &&
    typeof item.price === "number" &&
    Number.isFinite(item.price) &&
    item.price >= 0 &&
    typeof item.minimum === "number" &&
    Number.isSafeInteger(item.minimum) &&
    item.minimum >= 0
  );
}

export async function GET() {
  await connection();
  return Response.json(getDb().inventory);
}

export async function PUT(request: Request) {
  const db = getDb();
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return errorResponse("طلب غير صالح.", 400);
  }

  if (!Array.isArray(body)) {
    return errorResponse("بيانات المخزون غير صالحة.", 400);
  }

  const items = body.filter(isInventoryItem);
  if (items.length !== body.length) {
    return errorResponse("بيانات المخزون غير صالحة.", 400);
  }

  const ids = new Set(items.map((item) => item.id));
  if (ids.size !== items.length) {
    return errorResponse("بيانات المخزون غير صالحة.", 400);
  }

  db.inventory = items;
  return Response.json(db.inventory);
}
