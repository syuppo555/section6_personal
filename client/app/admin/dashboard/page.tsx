"use client";

import React from "react";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("admin_token");

    if (token === "sample-admin-token") {
      // トークン一致 → 入室OK
      setAuthorized(true);
    } else {
      // トークン不一致 → ログイン画面へ移動
      window.location.href = "/admin/login";
    }
  }, []);

  if (!authorized) return <p>チェック中...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>管理画面（Dashboard）</h2>
      <p>ここにトップページ編集機能を追加できます。</p>

      <button
        onClick={() => {
          localStorage.removeItem("admin_token");
          window.location.href = "/admin/login";
        }}
      >
        ログアウト
      </button>
    </div>
  );
}
