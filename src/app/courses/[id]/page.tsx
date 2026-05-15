import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { lessons } from "@/lib/lessons";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  return lessons.map((lesson) => ({ id: lesson.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const lesson = lessons.find((l) => l.id === id);
  if (!lesson) return {};
  return {
    title: `No.${lesson.num} ${lesson.name.replace(/\n/g, " ")} | Sugar Flower Lesson`,
    description: lesson.lead.replace(/\n/g, " "),
  };
}

export default async function CoursePage({ params }: Props) {
  const { id } = await params;
  const idx = lessons.findIndex((l) => l.id === id);
  if (idx === -1) notFound();

  const lesson = lessons[idx];
  const prev = idx > 0 ? lessons[idx - 1] : null;
  const next = idx < lessons.length - 1 ? lessons[idx + 1] : null;

  return (
    <div
      style={{ backgroundColor: "var(--sf-bg, #f5f4f0)", color: "var(--sf-text, #1a1917)", minHeight: "100vh" }}
    >
      {/* ── ヘッダーナビ ── */}
      <header
        style={{ borderBottom: "1px solid var(--sf-border, #c8c4be)" }}
        className="px-6 md:px-16 py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3"
      >
        <Link
          href="/"
          style={{
            fontFamily: "var(--font-heading), serif",
            color: "var(--sf-text-muted, #6b6860)",
            fontSize: "11px",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            textDecoration: "none",
          }}
          className="hover:opacity-60 transition-opacity inline-flex items-center gap-2"
        >
          <span style={{ fontSize: "14px" }}>←</span>
          Back to Courses
        </Link>

        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <p
            style={{
              fontFamily: "var(--font-heading), serif",
              fontSize: "11px",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "var(--sf-text, #1a1917)",
            }}
          >
            <span style={{ color: "var(--sf-accent, #c8271b)", marginRight: "8px" }}>
              No.{lesson.num}
            </span>
            {lesson.nameEn}
          </p>
          <span
            style={{
              fontFamily: "var(--font-serif-jp), serif",
              fontSize: "10px",
              letterSpacing: "0.12em",
              color: "var(--sf-gold, #a8885a)",
              border: "1px solid var(--sf-gold, #a8885a)",
              padding: "2px 10px",
              display: "inline-block",
            }}
          >
            {lesson.tag}
          </span>
        </div>
      </header>

      {/* ── ヒーロー写真 ── */}
      <div className="w-full" style={{ height: "60vh", position: "relative", overflow: "hidden" }}>
        <Image
          src={lesson.heroPoto}
          alt={lesson.name.replace(/\n/g, " ")}
          fill
          style={{ objectFit: "cover", objectPosition: "center" }}
          priority
          sizes="100vw"
        />
        {/* オーバーレイ */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, transparent 60%, rgba(26,25,23,0.35) 100%)",
          }}
        />
      </div>

      {/* ── 講座名 + リード ── */}
      <section className="px-6 md:px-16 py-14 md:py-20 max-w-5xl">
        <p
          style={{
            fontFamily: "var(--font-heading), serif",
            fontSize: "10px",
            letterSpacing: "0.38em",
            textTransform: "uppercase",
            color: "var(--sf-accent, #c8271b)",
            marginBottom: "16px",
          }}
        >
          No.{lesson.num}
        </p>
        <h1
          style={{
            fontFamily: "var(--font-heading), serif",
            fontSize: "clamp(2.6rem, 6vw, 5rem)",
            fontWeight: 300,
            lineHeight: 1.15,
            letterSpacing: "0.04em",
            color: "var(--sf-text, #1a1917)",
            marginBottom: "28px",
          }}
        >
          {lesson.nameEn}
        </h1>
        <div
          style={{
            width: "40px",
            height: "1px",
            backgroundColor: "var(--sf-gold, #a8885a)",
            marginBottom: "24px",
          }}
        />
        <p
          style={{
            fontFamily: "var(--font-serif-jp), serif",
            fontSize: "clamp(1rem, 2vw, 1.25rem)",
            lineHeight: 1.9,
            color: "var(--sf-text-muted, #6b6860)",
            whiteSpace: "pre-line",
            maxWidth: "480px",
          }}
        >
          {lesson.lead}
        </p>
      </section>

      {/* ── 詳細カード ── */}
      <section
        className="mx-6 md:mx-16 mb-16"
        style={{
          border: "1px solid var(--sf-border, #c8c4be)",
          padding: "40px 48px",
          maxWidth: "860px",
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Sessions */}
          <div>
            <p
              style={{
                fontFamily: "var(--font-heading), serif",
                fontSize: "9px",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "var(--sf-gold, #a8885a)",
                marginBottom: "10px",
              }}
            >
              Sessions
            </p>
            <p
              style={{
                fontFamily: "var(--font-serif-jp), serif",
                fontSize: "1.1rem",
                color: "var(--sf-text, #1a1917)",
              }}
            >
              {lesson.details.sessions}
            </p>
          </div>
          {/* Level */}
          <div>
            <p
              style={{
                fontFamily: "var(--font-heading), serif",
                fontSize: "9px",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "var(--sf-gold, #a8885a)",
                marginBottom: "10px",
              }}
            >
              Level
            </p>
            <p
              style={{
                fontFamily: "var(--font-serif-jp), serif",
                fontSize: "1.1rem",
                color: "var(--sf-text, #1a1917)",
              }}
            >
              {lesson.details.level}
            </p>
          </div>
          {/* Output */}
          <div>
            <p
              style={{
                fontFamily: "var(--font-heading), serif",
                fontSize: "9px",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "var(--sf-gold, #a8885a)",
                marginBottom: "10px",
              }}
            >
              Output
            </p>
            <p
              style={{
                fontFamily: "var(--font-serif-jp), serif",
                fontSize: "1.1rem",
                color: "var(--sf-text, #1a1917)",
              }}
            >
              {lesson.details.output}
            </p>
          </div>
        </div>

        <div
          style={{ borderTop: "1px solid var(--sf-border, #c8c4be)", paddingTop: "32px" }}
        >
          <a
            href="mailto:info@sugarflower.jp"
            style={{
              fontFamily: "var(--font-heading), serif",
              fontSize: "11px",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "var(--sf-white, #ffffff)",
              backgroundColor: "var(--sf-accent, #c8271b)",
              padding: "14px 32px",
              display: "inline-block",
              textDecoration: "none",
            }}
            className="hover:opacity-80 transition-opacity"
          >
            Enquire
          </a>
        </div>
      </section>

      {/* ── WISH LIST ── */}
      <section className="px-6 md:px-16 mb-16 max-w-2xl">
        <p
          style={{
            fontFamily: "var(--font-heading), serif",
            fontSize: "9px",
            letterSpacing: "0.38em",
            textTransform: "uppercase",
            color: "var(--sf-gold, #a8885a)",
            marginBottom: "20px",
          }}
        >
          Wish List
        </p>
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }} className="flex flex-col gap-4">
          {lesson.wishItems.map((item, i) => (
            <li key={i} className="flex items-start gap-4">
              {/* チェックボックス風 */}
              <span
                style={{
                  width: "18px",
                  height: "18px",
                  border: `1px solid ${item.checked ? "var(--sf-accent, #c8271b)" : "var(--sf-border, #c8c4be)"}`,
                  backgroundColor: item.checked ? "var(--sf-accent, #c8271b)" : "transparent",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  marginTop: "2px",
                }}
              >
                {item.checked && (
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path
                      d="M1 4L3.8 7L9 1"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-serif-jp), serif",
                  fontSize: "0.92rem",
                  lineHeight: 1.7,
                  color: item.checked
                    ? "var(--sf-text, #1a1917)"
                    : "var(--sf-text-muted, #6b6860)",
                }}
              >
                {item.text}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* ── 説明文 ── */}
      <section
        className="px-6 md:px-16 mb-16 max-w-2xl"
        style={{ borderTop: "1px solid var(--sf-border, #c8c4be)", paddingTop: "48px" }}
      >
        <p
          style={{
            fontFamily: "var(--font-serif-jp), serif",
            fontSize: "0.95rem",
            lineHeight: 2.1,
            color: "var(--sf-text, #1a1917)",
          }}
        >
          {lesson.description}
        </p>
      </section>

      {/* ── フォトギャラリー ── */}
      {lesson.photos.length > 0 && (
        <section className="px-6 md:px-16 mb-20">
          <p
            style={{
              fontFamily: "var(--font-heading), serif",
              fontSize: "9px",
              letterSpacing: "0.38em",
              textTransform: "uppercase",
              color: "var(--sf-gold, #a8885a)",
              marginBottom: "20px",
            }}
          >
            Gallery
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {lesson.photos.map((photo, i) => (
              <div
                key={i}
                style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden" }}
              >
                <Image
                  src={photo}
                  alt={`${lesson.name.replace(/\n/g, " ")} — ${i + 1}`}
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── ナビゲーション ── */}
      <nav
        style={{ borderTop: "1px solid var(--sf-border, #c8c4be)" }}
        className="px-6 md:px-16 py-10 flex justify-between items-center"
      >
        {prev ? (
          <Link
            href={`/courses/${prev.id}`}
            style={{
              fontFamily: "var(--font-heading), serif",
              fontSize: "11px",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--sf-text-muted, #6b6860)",
              textDecoration: "none",
            }}
            className="hover:opacity-60 transition-opacity flex flex-col gap-1"
          >
            <span style={{ fontSize: "18px" }}>←</span>
            <span style={{ color: "var(--sf-accent, #c8271b)", fontSize: "9px" }}>
              No.{prev.num}
            </span>
            <span>{prev.nameEn}</span>
          </Link>
        ) : (
          <div />
        )}

        {next ? (
          <Link
            href={`/courses/${next.id}`}
            style={{
              fontFamily: "var(--font-heading), serif",
              fontSize: "11px",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--sf-text-muted, #6b6860)",
              textDecoration: "none",
              textAlign: "right",
            }}
            className="hover:opacity-60 transition-opacity flex flex-col gap-1 items-end"
          >
            <span style={{ fontSize: "18px" }}>→</span>
            <span style={{ color: "var(--sf-accent, #c8271b)", fontSize: "9px" }}>
              No.{next.num}
            </span>
            <span>{next.nameEn}</span>
          </Link>
        ) : (
          <div />
        )}
      </nav>

      {/* ── フッター ── */}
      <footer
        style={{
          backgroundColor: "var(--sf-sidebar-bg, #d6d2cc)",
          borderTop: "1px solid var(--sf-border, #c8c4be)",
        }}
        className="px-6 md:px-16 py-8"
      >
        <p
          style={{
            fontFamily: "var(--font-heading), serif",
            fontSize: "9px",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "var(--sf-text-muted, #6b6860)",
          }}
        >
          © 2025 Sugar Flower Lesson. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
