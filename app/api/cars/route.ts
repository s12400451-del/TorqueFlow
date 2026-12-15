import { connection } from "next/server";
import type { Car } from "@/types";
import { getDb, nextNumericId } from "../_lib/db";
import {
  errorResponse,
  isNonEmptyString,
  readObject,
} from "../_lib/http";

export async function GET() {
  await connection();
  return Response.json(getDb().cars);
}

export async function POST(request: Request) {
  const db = getDb();
  const payload = await readObject(request);

  if (!payload) {
    return errorResponse("طلب غير صالح.", 400);
  }

  const plate = isNonEmptyString(payload.plate) ? payload.plate.trim() : "";
  const brand = isNonEmptyString(payload.brand) ? payload.brand.trim() : "";
  const model = isNonEmptyString(payload.model) ? payload.model.trim() : "";
  const owner = isNonEmptyString(payload.owner) ? payload.owner.trim() : "";
  const year = Number(payload.year);

  if (!plate || !brand || !model || !owner) {
    return errorResponse("عبّي كل الحقول.", 400);
  }

  if (!Number.isInteger(year) || year < 1980 || year > 2030) {
    return errorResponse("سنة الصنع لازم تكون بين 1980 و 2030.", 400);
  }

  if (db.cars.some((car) => car.plate === plate)) {
    return errorResponse("هاي اللوحة مسجلة من قبل.", 409);
  }

  const newCar: Car = {
    id: nextNumericId(db.cars),
    plate,
    brand,
    model,
    year,
    mileage: 0,
    owner,
  };

  db.cars.push(newCar);
  return Response.json(newCar, { status: 201 });
}
