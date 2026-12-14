"use client";

import { useState, type ChangeEvent, type SubmitEvent } from "react";
import "./login.css";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const res = await fetch("/api/users", {
      method: "POST",
      body: JSON.stringify({ action: "login", email, password }),
    });

    const data = await res.json();

    if (res.ok) {
      window.localStorage.setItem("tf-name", data.name);
      window.localStorage.setItem("tf-role", data.role);
      window.location.href =
        data.role === "عميل" ? "/my-invoices" : "/dashboard";
    } else {
      setError(data.message);
    }
  }

  return (
    <main className="lg-page" dir="rtl">
      <div className="lg-demo">
        <span className="lg-demo-icon">🔑</span>
        <div>
          <strong>بيانات الدخول التجريبية</strong> <small>نشط الآن</small>
          <p>حسابات تجريبية: <b>customer@demo.com</b></p>
          <p>أو <b>staff@demo.com</b> كلمة السر <b>1234</b></p>
        </div>
      </div>

      <div className="lg-box lg-brand">
        <span className="lg-logo">🔧</span>
        <div>
          <h1>TorqueFlow</h1>
          <p>بوابة إدارة العمليات والخدمات الهندسية</p>
        </div>
        <span className="lg-status">🟢 النظام متصل</span>
      </div>

      <div className="lg-tabs">
        <a href="/login" className="lg-active">تسجيل الدخول</a>
        <a href="/register">إنشاء حساب جديد</a>
      </div>

      <div className="lg-box">
        <div className="lg-row">
          <div>
            <h2>تسجيل الدخول</h2>
            <p className="lg-muted">الوصول إلى سجل المركبات وجدول الصيانة</p>
          </div>
          <span className="lg-shield">🛡️</span>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="lg-row">
            <label htmlFor="email">البريد الإلكتروني</label>
            <span className="lg-muted">مثال: customer@demo.com</span>
          </div>
          <div className="lg-input">
            <span>@</span>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="lg-row">
            <label htmlFor="password">كلمة السر</label>
            <a href="#">نسيت كلمة السر؟</a>
          </div>
          <div className="lg-input">
            <button type="button" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? "🙈" : "👁️"}
            </button>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <p className="lg-error">⚠️ {error}</p>}

          <div className="lg-row">
            <label className="lg-check">
              <input type="checkbox" defaultChecked /> تذكر تسجيل دخولي على هذا الجهاز
            </label>
            <span className="lg-muted">🔒 256-bit TLS</span>
          </div>

          <button type="submit" className="lg-submit">دخول ←</button>
        </form>

        <p className="lg-muted lg-center">
          ليس لديك حساب في مركز خدمات السيارات؟ <a href="/register">سجل حساب جديد الآن</a>
        </p>
      </div>

      <div className="lg-cards">
        <div className="lg-box">
          <span>⚡</span>
          <div>
            <p className="lg-muted">زمن الفحص</p>
            <strong>15 دقيقة فورية</strong>
          </div>
        </div>
        <div className="lg-box">
          <span>📋</span>
          <div>
            <p className="lg-muted">ضمان مركز خدمات السيارات</p>
            <strong>معتمد 100%</strong>
          </div>
        </div>
      </div>
    </main>
  );
}

export default LoginPage;