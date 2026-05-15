import type { Metadata } from "next";
import { faqCategories } from "@/lib/faq";

export const metadata: Metadata = {
  title: "よくあるご質問 | シュガーフラワー講座",
  description:
    "シュガーフラワー講座に関するよくあるご質問をまとめています。受講前の疑問、料金、素材についてお答えします。",
  openGraph: {
    title: "よくあるご質問 | シュガーフラワー講座",
    description: "シュガーフラワー講座に関するよくあるご質問をまとめています。",
    type: "website",
  },
};

export default function FaqPage() {
  return (
    <main
      style={{ backgroundColor: "var(--sf-bg)", color: "var(--sf-text)" }}
      className="min-h-screen"
    >
      {/* ページヘッダー */}
      <header
        className="border-b px-8 md:px-16 lg:px-24 py-16 md:py-24"
        style={{ borderColor: "var(--sf-border)" }}
      >
        {/* ラベル */}
        <p
          className="text-[10px] tracking-[0.4em] uppercase mb-4"
          style={{
            fontFamily: "var(--font-heading), 'Cormorant Garamond', serif",
            color: "var(--sf-accent)",
          }}
        >
          FAQ
        </p>

        {/* メイン見出し */}
        <h1
          className="text-[clamp(2.5rem,6vw,5rem)] leading-none font-light tracking-tight"
          style={{
            fontFamily: "var(--font-heading), 'Cormorant Garamond', serif",
            color: "var(--sf-text)",
          }}
        >
          よくあるご質問
        </h1>

        {/* サブキャプション */}
        <p
          className="mt-4 text-sm"
          style={{
            fontFamily: "var(--font-serif-jp), 'Noto Serif JP', serif",
            color: "var(--sf-text-muted)",
          }}
        >
          Frequently Asked Questions
        </p>
      </header>

      {/* FAQ本体 */}
      <div className="px-8 md:px-16 lg:px-24 py-16 md:py-24 max-w-4xl">
        {faqCategories.map((category) => (
          <section key={category.id} className="mb-16 last:mb-0">
            {/* カテゴリー見出し */}
            <h2
              className="text-[11px] tracking-[0.3em] uppercase mb-8 pb-3 border-b"
              style={{
                fontFamily: "var(--font-heading), 'Cormorant Garamond', serif",
                color: "var(--sf-accent)",
                borderColor: "var(--sf-accent)",
              }}
            >
              {category.title}
            </h2>

            {/* Q&Aリスト */}
            <div className="space-y-0">
              {category.items.map((item, idx) => (
                <details
                  key={idx}
                  className="group border-b"
                  style={{ borderColor: "var(--sf-border)" }}
                >
                  <summary
                    className="flex items-start gap-4 py-5 cursor-pointer list-none select-none"
                    style={{ fontFamily: "var(--font-serif-jp), 'Noto Serif JP', serif" }}
                  >
                    {/* Q ラベル */}
                    <span
                      className="shrink-0 w-6 h-6 flex items-center justify-center text-[11px] font-medium leading-none mt-0.5"
                      style={{
                        backgroundColor: "var(--sf-accent)",
                        color: "var(--sf-white)",
                        fontFamily: "var(--font-heading), 'Cormorant Garamond', serif",
                      }}
                    >
                      Q
                    </span>

                    {/* 質問テキスト */}
                    <span
                      className="flex-1 text-sm md:text-base leading-relaxed"
                      style={{ color: "var(--sf-text)" }}
                    >
                      {item.q}
                    </span>

                    {/* 開閉アイコン */}
                    <span
                      className="shrink-0 mt-0.5 transition-transform duration-200 group-open:rotate-45"
                      style={{ color: "var(--sf-text-muted)" }}
                      aria-hidden="true"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M8 2V14M2 8H14"
                          stroke="currentColor"
                          strokeWidth="1.2"
                          strokeLinecap="square"
                        />
                      </svg>
                    </span>
                  </summary>

                  {/* 回答 */}
                  <div
                    className="flex items-start gap-4 pb-6 pt-1"
                    style={{ fontFamily: "var(--font-serif-jp), 'Noto Serif JP', serif" }}
                  >
                    {/* A ラベル */}
                    <span
                      className="shrink-0 w-6 h-6 flex items-center justify-center text-[11px] font-medium leading-none mt-0.5"
                      style={{
                        backgroundColor: "var(--sf-gold)",
                        color: "var(--sf-white)",
                        fontFamily: "var(--font-heading), 'Cormorant Garamond', serif",
                      }}
                    >
                      A
                    </span>

                    {/* 回答テキスト */}
                    <p
                      className="flex-1 text-sm md:text-base leading-relaxed"
                      style={{ color: "var(--sf-text-muted)" }}
                    >
                      {item.a}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* お問い合わせCTA */}
      <div
        className="mx-8 md:mx-16 lg:mx-24 mb-16 md:mb-24 border px-8 py-10"
        style={{ borderColor: "var(--sf-border)" }}
      >
        <p
          className="text-[10px] tracking-[0.3em] uppercase mb-3"
          style={{
            fontFamily: "var(--font-heading), 'Cormorant Garamond', serif",
            color: "var(--sf-text-muted)",
          }}
        >
          Contact
        </p>
        <p
          className="text-sm mb-6"
          style={{
            fontFamily: "var(--font-serif-jp), 'Noto Serif JP', serif",
            color: "var(--sf-text)",
          }}
        >
          ご不明な点はLINEにてお気軽にお問い合わせください。
        </p>
        <a
          href="/"
          className="inline-block text-[10px] tracking-[0.3em] uppercase px-6 py-3 transition-colors duration-200"
          style={{
            fontFamily: "var(--font-heading), 'Cormorant Garamond', serif",
            backgroundColor: "var(--sf-text)",
            color: "var(--sf-bg)",
          }}
        >
          トップページへ戻る
        </a>
      </div>

      {/* フッター */}
      <footer
        className="border-t px-8 md:px-16 py-12"
        style={{
          backgroundColor: "var(--sf-sidebar-bg, #d6d2cc)",
          borderColor: "var(--sf-border)",
        }}
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p
              className="text-[10px] tracking-[0.32em] uppercase mb-1"
              style={{
                fontFamily: "var(--font-heading), serif",
                color: "var(--sf-text)",
              }}
            >
              Sugar Flower Lesson
            </p>
            <p
              className="text-[12px]"
              style={{
                fontFamily: "var(--font-serif-jp), serif",
                color: "var(--sf-text-muted)",
              }}
            >
              シュガーフラワー講座
            </p>
          </div>
          <div
            className="flex gap-8 text-[9px] tracking-[0.2em] uppercase"
            style={{
              fontFamily: "var(--font-heading), serif",
              color: "var(--sf-text-muted)",
            }}
          >
            <span>2025–2026</span>
            <a href="/" style={{ color: "inherit" }}>
              All Courses
            </a>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t" style={{ borderColor: "var(--sf-border)" }}>
          <p
            className="text-[9px] tracking-[0.12em]"
            style={{
              fontFamily: "var(--font-heading), serif",
              color: "#b8a08a",
            }}
          >
            © 2025 Sugar Flower Lesson. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
