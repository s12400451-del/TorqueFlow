import { getDb } from "../../_lib/db";
import { errorResponse } from "../../_lib/http";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const carId = Number(id);
  const db = getDb();

  if (!Number.isInteger(carId)) {
    return errorResponse("رقم السيارة غير صالح.", 400);
  }

  const index = db.cars.findIndex((car) => car.id === carId);
  if (index === -1) {
    return errorResponse("السيارة غير موجودة.", 404);
  }

  db.cars.splice(index, 1);
  db.requests = db.requests.filter((request) => request.carId !== carId);

  return Response.json({ ok: true });
}
