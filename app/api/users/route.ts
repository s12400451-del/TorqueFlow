interface User {
  name: string;
  email: string;
  password: string;
  role: string;
}

const users: User[] = [
  { name: "أحمد منصور", email: "customer@demo.com", password: "1234", role: "عميل" },
  { name: "مريم", email: "staff@demo.com", password: "1234", role: "مديرة النظام" },
];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function errorResponse(message: string, status: number) {
  return Response.json({ message }, { status });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return errorResponse("طلب غير صالح.", 400);
  }

  if (typeof body !== "object" || body === null) {
    return errorResponse("طلب غير صالح.", 400);
  }

  const payload = body as Record<string, unknown>;
  const email =
    typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  const password =
    typeof payload.password === "string" ? payload.password : "";

  if (payload.action === "register") {
    if (
      typeof payload.name !== "string" ||
      payload.name.trim() === "" ||
      !emailPattern.test(email) ||
      password.length < 8
    ) {
      return errorResponse("بيانات التسجيل غير مكتملة.", 400);
    }

    const exists = users.find((user) => user.email === email);

    if (exists) {
      return errorResponse("هذا البريد مسجل من قبل.", 400);
    }

    const name = payload.name.trim();
    users.push({ name, email, password, role: "عميل" });
    return Response.json({ name, role: "عميل" });
  }

  if (email === "" || password === "") {
    return errorResponse("البريد أو كلمة السر غير صحيحة.", 401);
  }

  const found = users.find(
    (user) => user.email === email && user.password === password
  );

  if (!found) {
    return errorResponse("البريد أو كلمة السر غير صحيحة.", 401);
  }

  return Response.json({ name: found.name, role: found.role });
}
