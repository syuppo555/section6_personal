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

// --- サーバー起動 ---
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
