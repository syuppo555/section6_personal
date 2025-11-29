import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { name, email, message } = await request.json();

  console.log("受信したデータ:", { name, email, message });

  // ここでメール送信やDB登録などを行う
  // 例: sendEmail(name, email, message)
  // 例: saveToDatabase(name, email, message)

  return NextResponse.json({ message: "success" }, { status: 200 });
}
