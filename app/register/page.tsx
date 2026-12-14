"use client";

import { useState, type SubmitEvent } from "react";
import "../login/login.css";

function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setDone(false);

    if (password !== confirm) {
      setError("كلمتا السر غير متطابقتين.");
      return;
    }

    const res = await fetch("/api/users", {
      method: "POST",
      body: JSON.stringify({ action: "register", name, email, password }),
    });

    if (res.ok) {
      setError("");
      setDone(true);
    } else {
      const data = await res.json();
      setError(data.message);
    }
  }

  return (
    <main className="lg-page" dir="rtl">
      <div className="lg-tabs">
        <a href="/login">تسجيل الدخول</a>
        <a href="/register" className="lg-active">إنشاء حساب جديد</a>
      </div>

      <div className="lg-box">
        <h2>إنشاء حساب جديد</h2>

        <form onSubmit={handleSubmit}>
          <div className="lg-row">
            <label htmlFor="name">الاسم الكامل</label>
          </div>
          <div className="lg-input">
            <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>

          <div className="lg-row">
            <label htmlFor="email">البريد الإلكتروني</label>
          </div>
          <div className="lg-input">
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>

          <div className="lg-row">
            <label htmlFor="password">كلمة السر</label>
          </div>
          <div className="lg-input">
            <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>

          <div className="lg-row">
            <label htmlFor="confirm">تأكيد كلمة السر</label>
          </div>
          <div className="lg-input">
            <input id="confirm" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
          </div>

          {error && <p className="lg-error">⚠️ {error}</p>}
          {done && (
            <p className="lg-center">
              ✅ تم إنشاء الحساب، أهلاً {name}. <a href="/login">سجل دخولك الآن</a>
            </p>
          )}

          <button type="submit" className="lg-submit">إنشاء حساب</button>
        </form>

        <p className="lg-center">
          <a href="/">← الرجوع للرئيسية</a>
        </p>
      </div>
    </main>
  );
}

export default RegisterPage;