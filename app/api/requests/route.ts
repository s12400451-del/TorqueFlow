import { connection } from "next/server";
import type { MaintenanceRequest } from "@/types";
import { servicePrices, statusList } from "../../services";
import { getDb, nextNumericId } from "../_lib/db";
import {
  errorResponse,
  isNonEmptyString,
  readObject,
} from "../_lib/http";

function isValidDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(value + "T00:00:00Z");
  return (
    !Number.isNaN(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === value
  );
}

export async function GET() {
  await connection();
  return Response.json(getDb().requests);
}

export async function POST(request: Request) {
  const db = getDb();
  const payload = await readObject(request);

  if (!payload) {
    return errorResponse("طلب غير صالح.", 400);
  }

  const carId = Number(payload.carId);
  const service = isNonEmptyString(payload.service)
    ? payload.service.trim()
    : "";
  const date = isNonEmptyString(payload.date) ? payload.date.trim() : "";
  const description = isNonEmptyString(payload.description)
    ? payload.description.trim()
    : "";
  const owner = isNonEmptyString(payload.owner) ? payload.owner.trim() : "";

  if (!Number.isInteger(carId)) {
    return errorResponse("السيارة غير صالحة.", 400);
  }

  if (!db.cars.some((car) => car.id === carId)) {
    return errorResponse("السيارة غير موجودة.", 404);
  }

  if (!service || !date || !description || !owner) {
    return errorResponse("اختر الخدمة والتاريخ واكتب وصف العطل.", 400);
  }

  if (!(service in servicePrices)) {
    return errorResponse("الخدمة المطلوبة غير صالحة.", 400);
  }

  if (!isValidDate(date)) {
    return errorResponse("تاريخ الصيانة غير صالح.", 400);
  }

  const newRequest: MaintenanceRequest = {
    id: nextNumericId(db.requests),
    carId,
    service,
    date,
    description,
    status: statusList[0],
    owner,
    paid: false,
  };

  db.requests.push(newRequest);
  return Response.json(newRequest, { status: 201 });
}
