"use client";

import { useEffect, useState, type SubmitEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "@/hooks/useForm";
import { notifyStorageChange } from "@/hooks/useStoredValue";
import "./login.css";

type LoginFormValues = {
  email: string;
  password: string;
};

const initialValues: LoginFormValues = { email: "", password: "" };
const demoEmails = ["customer@demo.com", "staff@demo.com"];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ApiResponse {
  name?: string;
  role?: string;
  message?: string;
}

function LoginPage() {
  const router = useRouter();
  const { values, errors, setErrors, handleChange } =
    useForm<LoginFormValues>(initialValues);
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const role = window.localStorage.getItem("tf-role");
    if (role === "عميل") router.replace("/dashboard");
    else if (role === "مديرة النظام") router.replace("/operations");
  }, [router]);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setServerError("");
    setSuccessMessage("");

    const email = values.email.trim().toLowerCase();
    const password = values.password;
    const nextErrors: Partial<Record<keyof LoginFormValues, string>> = {};

    if (email === "") {
      nextErrors.email = "البريد الإلكتروني مطلوب.";
    } else if (!emailPattern.test(email)) {
      nextErrors.email = "أدخل بريداً إلكترونياً صحيحاً.";
    }

    const isDemoAccount = demoEmails.includes(email);

    if (password === "") {
      nextErrors.password = "كلمة السر مطلوبة.";
    } else if (password.length < 8 && !(isDemoAccount && password === "1234")) {
      nextErrors.password = "كلمة السر يجب أن تكون 8 أحرف على الأقل.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("/api/users", {
        method: "POST",
        body: JSON.stringify({ action: "login", email, password }),
      });

      const data: ApiResponse = await res.json();

      if (res.ok && data.name && data.role) {
        window.localStorage.setItem("tf-name", data.name);
        window.localStorage.setItem("tf-role", data.role);
        notifyStorageChange();
        setSuccessMessage("✅ تم تسجيل الدخول بنجاح، جارٍ التحويل...");
        const destination =
          data.role === "عميل" ? "/dashboard" : "/operations";
        window.setTimeout(() => {
          router.replace(destination);
        }, 700);
      } else {
        setServerError(data.message ?? "البريد أو كلمة السر غير صحيحة.");
        setSubmitting(false);
      }
    } catch {
      setServerError("تعذر الاتصال بالخادم، حاول مرة أخرى.");
      setSubmitting(false);
    }
  }

  return (
    <main className="lg-page" dir="rtl">
      <div className="lg-demo">
        <span className="lg-demo-icon">🔑</span>
        <div>
          <strong>بيانات الدخول التجريبية</strong> <small>نشط الآن</small>
          <p>
            حسابات تجريبية: <b>customer@demo.com</b> أو{" "}
            <b>staff@demo.com</b> — كلمة السر <b>1234</b>
          </p>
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

      <Link href="/" className="lg-home-btn">
        🏠 العودة إلى الصفحة الرئيسية
      </Link>

      <div className="lg-tabs">
        <Link href="/login" className="lg-active">
          تسجيل الدخول
        </Link>
        <Link href="/register">إنشاء حساب جديد</Link>
      </div>

      <div className="lg-box">
        <div className="lg-row">
          <div>
            <h2>تسجيل الدخول</h2>
            <p className="lg-muted">الوصول إلى سجل المركبات وجدول الصيانة</p>
          </div>
          <span className="lg-shield">🛡️</span>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="lg-row">
            <label htmlFor="email">البريد الإلكتروني</label>
            <span className="lg-muted">مثال: customer@demo.com</span>
          </div>
          <div className={errors.email ? "lg-input lg-input-error" : "lg-input"}>
            <span>@</span>
            <input
              id="email"
              type="email"
              value={values.email}
              onChange={handleChange("email")}
              aria-invalid={errors.email ? "true" : "false"}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
          </div>
          {errors.email && (
            <p className="lg-field-error" id="email-error" role="alert">
              {errors.email}
            </p>
          )}

          <div className="lg-row">
            <label htmlFor="password">كلمة السر</label>
            <Link href="#password">نسيت كلمة السر؟</Link>
          </div>
          <div
            className={errors.password ? "lg-input lg-input-error" : "lg-input"}
          >
            <button
              type="button"
              aria-label={showPassword ? "إخفاء كلمة السر" : "إظهار كلمة السر"}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={values.password}
              onChange={handleChange("password")}
              aria-invalid={errors.password ? "true" : "false"}
              aria-describedby={errors.password ? "password-error" : undefined}
            />
          </div>
          {errors.password && (
            <p className="lg-field-error" id="password-error" role="alert">
              {errors.password}
            </p>
          )}

          {serverError && <p className="lg-error">⚠️ {serverError}</p>}
          {successMessage && (
            <p className="lg-success" role="status">
              {successMessage}
            </p>
          )}

          <div className="lg-row">
            <label className="lg-check">
              <input type="checkbox" defaultChecked /> تذكر تسجيل دخولي على هذا
              الجهاز
            </label>
            <span className="lg-muted">🔒 256-bit TLS</span>
          </div>

          <button type="submit" className="lg-submit" disabled={submitting}>
            دخول ←
          </button>
        </form>

        <p className="lg-muted lg-center">
          ليس لديك حساب في مركز خدمات السيارات؟{" "}
          <Link href="/register">سجل حساب جديد الآن</Link>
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
