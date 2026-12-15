import { statusList } from "../../../services";
import { getDb } from "../../_lib/db";
import { errorResponse, readObject } from "../../_lib/http";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const requestId = Number(id);
  const db = getDb();

  if (!Number.isInteger(requestId)) {
    return errorResponse("رقم الطلب غير صالح.", 400);
  }

  const item = db.requests.find((row) => row.id === requestId);
  if (!item) {
    return errorResponse("الطلب غير موجود.", 404);
  }

  const payload = await readObject(request);
  if (!payload) {
    return errorResponse("طلب غير صالح.", 400);
  }

  if (payload.status === undefined && payload.paid === undefined) {
    return errorResponse("لا توجد بيانات للتحديث.", 400);
  }

  if (payload.status !== undefined) {
    if (
      typeof payload.status !== "string" ||
      !statusList.includes(payload.status)
    ) {
      return errorResponse("حالة الطلب غير صالحة.", 400);
    }
    item.status = payload.status;
  }

  if (payload.paid !== undefined) {
    if (typeof payload.paid !== "boolean") {
      return errorResponse("قيمة الدفع غير صالحة.", 400);
    }
    item.paid = payload.paid;
  }

  return Response.json(item);
}
