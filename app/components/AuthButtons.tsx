"use client";

/* eslint-disable @next/next/no-html-link-for-pages -- plain links are used across the project */
import { useEffect, useState } from "react";

function AuthButtons() {
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const name = window.localStorage.getItem("tf-name");
    if (name !== null) {
      setUserName(name);
    }
  }, []);

  function logout() {
    window.localStorage.removeItem("tf-name");
    window.localStorage.removeItem("tf-role");
  }

  if (userName !== "") {
    return (
      <div className="btns">
        <span className="nav-user">👤 {userName}</span>
        <a href="/login" className="red" onClick={logout}>
          خروج
        </a>
      </div>
    );
  }

  return (
    <div className="btns">
      <a href="/login">دخول</a>
      <a href="/register" className="red">
        تسجيل الدخول
      </a>
    </div>
  );
}

export default AuthButtons;
