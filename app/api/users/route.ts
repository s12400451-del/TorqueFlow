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

export async function POST(request: Request) {
  const body = await request.json();
  const email: string = body.email.trim().toLowerCase();
  const password: string = body.password;

 
  if (body.action === "register") {
    const exists = users.find((user) => user.email === email);

    if (exists) {
      return Response.json({ message: "هذا البريد مسجل من قبل." }, { status: 400 });
    }

    users.push({ name: body.name, email, password, role: "عميل" });
    return Response.json({ name: body.name, role: "عميل" });
  }


  const found = users.find(
    (user) => user.email === email && user.password === password
  );

  if (!found) {
    return Response.json({ message: "البريد أو كلمة السر غير صحيحة." }, { status: 401 });
  }

  return Response.json({ name: found.name, role: found.role });
}