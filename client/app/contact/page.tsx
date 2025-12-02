"use client";

import { useState } from "react";
import Link from "next/link";


export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [status, setStatus] = useState(""); // 送信結果のメッセージ表示用

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // 送信中表示
      setStatus("送信中...");

      // Fetch API を使ってバックエンドにデータを送る
      const res = await fetch("http://localhost:3001/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      if (res.ok) {
        setStatus("送信が完了しました！");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        const data = await res.json();
        setStatus(`送信に失敗しました: ${data?.error || res.statusText}`);
      }
    } catch (err) {
      console.error(err);
      setStatus("送信エラーが発生しました。サーバーが動作しているか確認してください。");
    }
  };

  return (
    <main style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
      <h1>お問い合わせ</h1>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

        {/* 名前 */}
        <div>
          <label>お名前</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        {/* メール */}
        <div>
          <label>メールアドレス</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        {/* 問い合わせ内容 */}
        <div>
          <label>お問い合わせ内容</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            rows={5}
            style={{ width: "100%", padding: "8px" }}
          ></textarea>
        </div>

        <button
          type="submit"
          style={{
            padding: "10px",
            background: "black",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          送信する
        </button>
      </form>

<div style={{ marginTop: "30px" }}>
  <Link
    href="/"
    style={{
      display: "inline-block",
      padding: "10px 20px",
      background: "#555",
      color: "white",
      textDecoration: "none",
      borderRadius: "4px",
    }}
  >
    トップページに戻る
  </Link>
</div>

      {status && <p style={{ marginTop: "20px" }}>{status}</p>}
    </main>
  );
}
