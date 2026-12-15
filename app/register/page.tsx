"use client";

import { useEffect, useState, type SubmitEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "@/hooks/useForm";
import { notifyStorageChange } from "@/hooks/useStoredValue";
import "../login/login.css";

type RegisterFormValues = {
  name: string;
  email: string;
  password: string;
  confirm: string;
};

const initialValues: RegisterFormValues = {
  name: "",
  email: "",
  password: "",
  confirm: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ApiResponse {
  name?: string;
  role?: string;
  message?: string;
}

function RegisterPage() {
  const router = useRouter();
  const { values, errors, setErrors, handleChange } =
    useForm<RegisterFormValues>(initialValues);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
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

    const name = values.name.trim();
    const email = values.email.trim().toLowerCase();
    const password = values.password;
    const confirm = values.confirm;
    const nextErrors: Partial<Record<keyof RegisterFormValues, string>> = {};

    if (name === "") {
      nextErrors.name = "الاسم الكامل مطلوب.";
    }

    if (email === "") {
      nextErrors.email = "البريد الإلكتروني مطلوب.";
    } else if (!emailPattern.test(email)) {
      nextErrors.email = "أدخل بريداً إلكترونياً صحيحاً.";
    }

    if (password === "") {
      nextErrors.password = "كلمة السر مطلوبة.";
    } else if (password.length < 8) {
      nextErrors.password = "كلمة السر يجب أن تكون 8 أحرف على الأقل.";
    }

    if (confirm === "") {
      nextErrors.confirm = "تأكيد كلمة السر مطلوب.";
    } else if (confirm !== password) {
      nextErrors.confirm = "كلمتا السر غير متطابقتين.";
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
        body: JSON.stringify({ action: "register", name, email, password }),
      });

      const data: ApiResponse = await res.json();

      if (res.ok && data.name && data.role) {
        window.localStorage.setItem("tf-name", data.name);
        window.localStorage.setItem("tf-role", data.role);
        notifyStorageChange();
        setSuccessMessage("✅ تم إنشاء الحساب بنجاح، جارٍ التحويل...");
        window.setTimeout(() => {
          router.replace("/dashboard");
        }, 700);
      } else {
        setServerError(data.message ?? "تعذر إنشاء الحساب، حاول مرة أخرى.");
        setSubmitting(false);
      }
    } catch {
      setServerError("تعذر الاتصال بالخادم، حاول مرة أخرى.");
      setSubmitting(false);
    }
  }

  return (
    <main className="lg-page" dir="rtl">
      <div className="lg-tabs">
        <Link href="/login">تسجيل الدخول</Link>
        <Link href="/register" className="lg-active">
          إنشاء حساب جديد
        </Link>
      </div>

      <div className="lg-box">
        <h2>إنشاء حساب جديد</h2>

        <form onSubmit={handleSubmit} noValidate>
          <div className="lg-row">
            <label htmlFor="name">الاسم الكامل</label>
          </div>
          <div className={errors.name ? "lg-input lg-input-error" : "lg-input"}>
            <input
              id="name"
              type="text"
              value={values.name}
              onChange={handleChange("name")}
              aria-invalid={errors.name ? "true" : "false"}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
          </div>
          {errors.name && (
            <p className="lg-field-error" id="name-error" role="alert">
              {errors.name}
            </p>
          )}

          <div className="lg-row">
            <label htmlFor="email">البريد الإلكتروني</label>
          </div>
          <div className={errors.email ? "lg-input lg-input-error" : "lg-input"}>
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

          <div className="lg-row">
            <label htmlFor="confirm">تأكيد كلمة السر</label>
          </div>
          <div
            className={errors.confirm ? "lg-input lg-input-error" : "lg-input"}
          >
            <button
              type="button"
              aria-label={
                showConfirm ? "إخفاء تأكيد كلمة السر" : "إظهار تأكيد كلمة السر"
              }
              onClick={() => setShowConfirm(!showConfirm)}
            >
              {showConfirm ? "🙈" : "👁️"}
            </button>
            <input
              id="confirm"
              type={showConfirm ? "text" : "password"}
              value={values.confirm}
              onChange={handleChange("confirm")}
              aria-invalid={errors.confirm ? "true" : "false"}
              aria-describedby={errors.confirm ? "confirm-error" : undefined}
            />
          </div>
          {errors.confirm && (
            <p className="lg-field-error" id="confirm-error" role="alert">
              {errors.confirm}
            </p>
          )}

          {serverError && <p className="lg-error">⚠️ {serverError}</p>}
          {successMessage && (
            <p className="lg-success" role="status">
              {successMessage}
            </p>
          )}

          <button type="submit" className="lg-submit" disabled={submitting}>
            إنشاء حساب
          </button>
        </form>

        <p className="lg-center">
          <Link href="/">← الرجوع للرئيسية</Link>
        </p>
      </div>
    </main>
  );
}

export default RegisterPage;
