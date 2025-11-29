// app/page.tsx
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
      
      {/* プロフィール */}
      <section style={{ marginBottom: "40px" }}>
        <h1>Shiho Usuki</h1>
        <Image
          src="/profile.jpg"
          alt="プロフィール写真"
          width={150}
          height={150}
          style={{ borderRadius: "50%" }}
        />
        <p>こんにちは！エンジニアを目指して学習中です。</p>
      </section>

      {/* 実績 */}
      <section style={{ marginBottom: "40px" }}>
        <h2>実績</h2>
        <ul>
          <li>Webサイト制作 ×1</li>
          <li>React 学習中</li>
          <li>ポートフォリオ作成中</li>
        </ul>
      </section>

      {/* スキル */}
      <section>
        <h2>スキル</h2>
        <ul>
          <li>HTML / CSS</li>
          <li>JavaScript</li>
          <li>React / Next.js</li>
        </ul>
      </section>

      <section style={{ marginTop: "60px" }}>
        <Link href="/contact">   
          お問い合わせ
        </Link>
      </section>
    </main>
  );
}
