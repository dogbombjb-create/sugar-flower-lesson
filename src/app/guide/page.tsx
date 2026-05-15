import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "はじめての方へ | シュガーフラワー講座",
  description: "シュガーフラワーとは何か、どんな技術を学ぶのか、どの講座から始めればよいのか——はじめて参加を検討される方へのご案内です。",
};

const headingFont = { fontFamily: "var(--font-heading), serif" };
const serifJP = { fontFamily: "var(--font-serif-jp), serif" };

const flowSteps = [
  { badge: "入口・単発", name: "花ごとのレッスン", sub: "好きな花を1輪から体験", id: "flower-lessons" },
  { badge: "基礎講座", name: "ビギナー講座", sub: "複数の花・ブーケへ", id: "sugar-flower-beginner" },
  { badge: "上級レッスン", name: "ハイエンドフラワー", sub: "高精度な花の制作", id: "high-end-flower" },
  { badge: "作品制作", name: "ハイエンドリース", sub: "複数の花を作品に", id: "high-end-wreath" },
  { badge: "ケーキ装飾", name: "シュガーケーキ", sub: "ケーキと合わせた作品", id: "sugar-cake" },
  { badge: "最終ゴール", name: "ウェディングシュガーケーキ", sub: "全技術の集大成", id: "wedding-cake" },
];

const choices = [
  {
    label: "CHOICE 01",
    title: "まず体験してみたい方",
    desc: "特定の花を1輪だけ作る「花ごとのレッスン」がおすすめです。1日完結で、道具や材料はすべてご用意しています。",
    href: "/courses/flower-lessons",
    cta: "花ごとのレッスンへ",
  },
  {
    label: "CHOICE 02",
    title: "基礎からしっかり学びたい方",
    desc: "複数の花と葉を学び、ブーケとして仕上げる「ビギナー講座」がおすすめです。基礎を体系的に習得できます。",
    href: "/courses/sugar-flower-beginner",
    cta: "ビギナー講座へ",
  },
  {
    label: "CHOICE 03",
    title: "どちらか迷っている方",
    desc: "FAQをご確認いただくか、LINEでご相談ください。経験・目的に合わせて、最適な講座をご案内します。",
    href: "/faq",
    cta: "FAQを見る",
  },
];

export default function GuidePage() {
  return (
    <main className="min-h-screen" style={{ backgroundColor: "#f5f4f0" }}>
      {/* ── ヒーロー ── */}
      <section
        className="relative w-full flex items-end"
        style={{
          minHeight: "50vh",
          backgroundImage: "url('/images/flower-lessons-hero.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(26,25,23,0.75) 0%, transparent 60%)" }}
        />
        <div className="relative z-10 px-8 md:px-16 pb-12 md:pb-16">
          <p
            className="text-[10px] tracking-[0.36em] uppercase text-[#c8a464] mb-3"
            style={headingFont}
          >
            For Beginners
          </p>
          <h1
            className="text-[clamp(36px,6vw,72px)] leading-[0.95] tracking-[0.04em] text-white mb-4"
            style={{ ...headingFont, fontWeight: 700 }}
          >
            はじめての方へ
          </h1>
          <p
            className="text-[13px] leading-[1.8] tracking-[0.06em] text-white/80 max-w-md"
            style={serifJP}
          >
            シュガーフラワーの世界への第一歩をご案内します
          </p>
        </div>
      </section>

      {/* ── シュガーフラワーとは ── */}
      <section className="border-b border-[#c8c4be]">
        <div className="max-w-[860px] mx-auto px-8 md:px-12 py-16 md:py-20">
          <p
            className="text-[9px] tracking-[0.32em] uppercase text-[#c8271b] mb-4"
            style={headingFont}
          >
            About Sugar Flower
          </p>
          <h2
            className="text-[clamp(28px,4vw,48px)] leading-[1.05] tracking-[0.04em] text-[#1a1917] mb-8"
            style={{ ...headingFont, fontWeight: 700 }}
          >
            シュガーフラワーとは
          </h2>
          <div className="w-12 h-[1px] bg-[#a8885a] mb-8" />

          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <h3
                className="text-[18px] leading-[1.3] tracking-[0.04em] text-[#1a1917] mb-4"
                style={{ ...headingFont, fontWeight: 600 }}
              >
                砂糖から作る、本物のような花
              </h3>
              <p
                className="text-[13px] leading-[2] tracking-[0.04em] text-[#6b6860] mb-4"
                style={serifJP}
              >
                シュガーフラワーとは、砂糖を主原料とした「シュガーペースト（フォンダン）」を使って作る、工芸的な花のことです。本物の花と見間違えるほど精巧な仕上がりになり、劣化しにくいため長期間飾ることができます。
              </p>
              <ul className="space-y-2">
                {["砂糖を主原料とした扱いやすい素材", "長期保存が可能", "ウェディングケーキや記念品として人気"].map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <span className="mt-[6px] w-1 h-1 rounded-full bg-[#a8885a] flex-shrink-0" />
                    <span className="text-[12px] text-[#6b6860]" style={serifJP}>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3
                className="text-[18px] leading-[1.3] tracking-[0.04em] text-[#1a1917] mb-4"
                style={{ ...headingFont, fontWeight: 600 }}
              >
                ケーキアートとしての歴史
              </h3>
              <p
                className="text-[13px] leading-[2] tracking-[0.04em] text-[#6b6860] mb-4"
                style={serifJP}
              >
                シュガーフラワーはイギリスを発祥とするシュガークラフトの一技術で、王室のウェディングケーキなど、特別なケーキの装飾として発展してきました。近年では日本でも教室が増え、趣味から本格的な技術習得まで楽しまれています。
              </p>
              <ul className="space-y-2">
                {["イギリス発祥のシュガークラフト技術", "王室ウェディングケーキの装飾として発展", "日本でも人気急上昇中"].map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <span className="mt-[6px] w-1 h-1 rounded-full bg-[#a8885a] flex-shrink-0" />
                    <span className="text-[12px] text-[#6b6860]" style={serifJP}>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── どの講座から始める？ ── */}
      <section className="border-b border-[#c8c4be]">
        <div className="max-w-[860px] mx-auto px-8 md:px-12 py-16 md:py-20">
          <p
            className="text-[9px] tracking-[0.32em] uppercase text-[#c8271b] mb-4"
            style={headingFont}
          >
            Choose Your Course
          </p>
          <h2
            className="text-[clamp(24px,3.5vw,40px)] leading-[1.1] tracking-[0.04em] text-[#1a1917] mb-10"
            style={{ ...headingFont, fontWeight: 700 }}
          >
            どの講座から始めればいいですか？
          </h2>

          <div className="grid md:grid-cols-3 gap-5">
            {choices.map((c) => (
              <div key={c.label} className="border border-[#c8c4be] p-6 flex flex-col">
                <p
                  className="text-[8px] tracking-[0.28em] uppercase text-[#c8271b] mb-3"
                  style={headingFont}
                >
                  {c.label}
                </p>
                <h3
                  className="text-[16px] leading-[1.3] tracking-[0.04em] text-[#1a1917] mb-3"
                  style={{ ...headingFont, fontWeight: 600 }}
                >
                  {c.title}
                </h3>
                <p
                  className="text-[12px] leading-[1.8] text-[#6b6860] mb-6 flex-1"
                  style={serifJP}
                >
                  {c.desc}
                </p>
                <Link
                  href={c.href}
                  className="block text-center py-2.5 border border-[#1a1917] text-[9px] tracking-[0.22em] uppercase text-[#1a1917] hover:bg-[#1a1917] hover:text-white transition-colors duration-300"
                  style={headingFont}
                >
                  {c.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 学びの全体像（フロー） ── */}
      <section className="border-b border-[#c8c4be]">
        <div className="max-w-[860px] mx-auto px-8 md:px-12 py-16 md:py-20">
          <p
            className="text-[9px] tracking-[0.32em] uppercase text-[#c8271b] mb-4"
            style={headingFont}
          >
            Learning Path
          </p>
          <h2
            className="text-[clamp(24px,3.5vw,40px)] leading-[1.1] tracking-[0.04em] text-[#1a1917] mb-10"
            style={{ ...headingFont, fontWeight: 700 }}
          >
            学びの全体像
          </h2>

          <div className="flex flex-col md:flex-row flex-wrap gap-4">
            {flowSteps.map((step, i) => (
              <div key={step.id} className="flex items-center gap-3">
                <Link
                  href={`/courses/${step.id}`}
                  className="border border-[#c8c4be] hover:border-[#c8271b] transition-colors p-4 min-w-[140px]"
                >
                  <p
                    className="text-[7px] tracking-[0.2em] uppercase text-[#c8271b] mb-1"
                    style={headingFont}
                  >
                    {step.badge}
                  </p>
                  <p
                    className="text-[13px] leading-[1.3] text-[#1a1917] mb-1"
                    style={{ ...headingFont, fontWeight: 600 }}
                  >
                    {step.name}
                  </p>
                  <p className="text-[10px] text-[#6b6860]" style={serifJP}>
                    {step.sub}
                  </p>
                </Link>
                {i < flowSteps.length - 1 && (
                  <span className="text-[#c8c4be] text-lg hidden md:block">→</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="px-8 md:px-12 py-16 text-center">
        <p
          className="text-[9px] tracking-[0.32em] uppercase text-[#c8271b] mb-4"
          style={headingFont}
        >
          Next Step
        </p>
        <h2
          className="text-[clamp(22px,3vw,36px)] leading-[1.2] text-[#1a1917] mb-6"
          style={{ ...headingFont, fontWeight: 700 }}
        >
          まずは一覧を見てみる
        </h2>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="px-8 py-3 bg-[#1a1917] text-white text-[9px] tracking-[0.24em] uppercase hover:bg-[#2c2820] transition-colors duration-300"
            style={headingFont}
          >
            全講座を見る
          </Link>
          <Link
            href="/faq"
            className="px-8 py-3 border border-[#1a1917] text-[#1a1917] text-[9px] tracking-[0.24em] uppercase hover:bg-[#1a1917] hover:text-white transition-colors duration-300"
            style={headingFont}
          >
            FAQ
          </Link>
        </div>
      </section>
    </main>
  );
}
