"use client";

import Link from "next/link";
import { notifyStorageChange, useStoredValue } from "@/hooks/useStoredValue";

function AuthButtons() {
  const storedName = useStoredValue("tf-name");
  const userName = storedName ?? "";

  function logout() {
    window.localStorage.removeItem("tf-name");
    window.localStorage.removeItem("tf-role");
    notifyStorageChange();
  }

  if (userName !== "") {
    return (
      <div className="btns">
        <span className="nav-user">👤 {userName}</span>
        <Link href="/login" className="red" onClick={logout}>
          خروج
        </Link>
      </div>
    );
  }

  return (
    <div className="btns">
      <Link href="/login">دخول</Link>
      <Link href="/register" className="red">
        إنشاء حساب
      </Link>
    </div>
  );
}

export default AuthButtons;
