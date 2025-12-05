import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import { PrismaClient } from "../generated/prisma";
const app = express();
const port = Number(process.env.PORT) || 4000;

// --- 中間処理（重要） ---
app.use(cors());
app.use(express.json()); // JSONデータを受け取る

// Prisma クライアント
const prisma = new PrismaClient();

// --- 動作確認用 ---
app.get("/", (req, res) => {
  res.send("API Server Running!");
});

// --- ① データ保存 API（POST /contact） ---
app.post("/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // バリデーション例
    if (!name || !email || !message) {
      return res.status(400).json({ error: "すべての項目は必須です。" });
    }

    // Prisma で保存
    const saved = await prisma.contact.create({
      data: { name, email, message },
    });

    res.json(saved);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "サーバー内部でエラーが発生しました。" });
  }
});


// ======================================
// ★ ここに追加 → 管理者ログイン API
// ======================================
app.post("/admin/login", async (req, res) => {
  const { username, password } = req.body;

   // 入力チェック
  if (!username || !password) {
    return res.status(400).json({ error: "username と password は必須です。" });
  }

   // Prisma で管理者を検索
  const admin = await prisma.admin.findUnique({
    where: { username },
  });

   // 一致チェック
  if (!admin || admin.password !== password) {
    return res.status(401).json({ error: "ユーザー名 または パスワードが違います" });
  }

  // 本来は JWT を発行するが、まずは簡易版として token を返す
  // 仮の固定トークン
  const token = "sample-admin-token";

  return res.json({ message: "ログイン成功", token });
});
// ======================================

// --- サーバー起動 ---
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
