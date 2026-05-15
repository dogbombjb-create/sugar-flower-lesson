"use client";

import { useEffect, useRef } from "react";

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // 写真アニメーション (data-rot属性で最終回転を保持)
    const photos = el.querySelectorAll<HTMLElement>(".sf-photo");
    photos.forEach((p, i) => {
      const rot = p.dataset.rot ?? "0";
      setTimeout(() => {
        p.style.transform = `translate(0,0) rotate(${rot}deg)`;
        p.style.opacity = "1";
      }, 80 + i * 60);
    });

    // 文字アニメーション
    const chars = el.querySelectorAll<HTMLElement>(".sf-char");
    chars.forEach((c, i) => {
      setTimeout(() => {
        c.style.transform = "translateY(0)";
        c.style.opacity = "1";
      }, 300 + i * 80);
    });
  }, []);

  return (
    <section
      ref={ref}
      className="relative w-full h-screen min-h-[600px] bg-grid overflow-hidden flex items-center justify-center"
      aria-label="シュガーフラワー講座"
    >
      {/* 括弧装飾 */}
      <svg
        className="absolute left-[8%] top-1/2 -translate-y-1/2 h-[55%] w-auto opacity-70 pointer-events-none"
        viewBox="0 0 60 420"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M 50,8 C 10,110 10,310 50,412"
          fill="none"
          stroke="#2c2118"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      <svg
        className="absolute right-[8%] top-1/2 -translate-y-1/2 h-[55%] w-auto opacity-70 pointer-events-none"
        viewBox="0 0 60 420"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M 10,8 C 50,110 50,310 10,412"
          fill="none"
          stroke="#2c2118"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>

      {/* 丸型写真 — 1 (左上) */}
      <div
        className="sf-photo absolute overflow-hidden rounded-full"
        data-rot="-8"
        style={{
          width: "clamp(100px,11vw,160px)",
          height: "clamp(100px,11vw,160px)",
          top: "8%",
          left: "14%",
          opacity: 0,
          transform: "translate(-20vw,-18vh) rotate(-8deg)",
          transition: "transform 1s cubic-bezier(0.215,0.61,0.355,1), opacity 0.6s ease",
        }}
        aria-hidden="true"
      >
        <div
          className="w-full h-full bg-cover bg-center scale-105"
          style={{ backgroundImage: "url('/images/flower-lessons-hero.jpg')" }}
        />
      </div>

      {/* 丸型写真 — 2 (右上) */}
      <div
        className="sf-photo absolute overflow-hidden"
        data-rot="6"
        style={{
          width: "clamp(80px,9vw,130px)",
          height: "clamp(110px,13vw,180px)",
          top: "9%",
          right: "16%",
          borderRadius: "8% 92% 4% 96%",
          opacity: 0,
          transform: "translate(18vw,-16vh) rotate(6deg)",
          transition: "transform 1s cubic-bezier(0.215,0.61,0.355,1) 0.1s, opacity 0.6s ease 0.1s",
        }}
        aria-hidden="true"
      >
        <div
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: "url('/images/high-end-wreath-hero.jpg')" }}
        />
      </div>

      {/* 丸型写真 — 3 (右中) */}
      <div
        className="sf-photo absolute overflow-hidden rounded-full hidden md:block"
        data-rot="4"
        style={{
          width: "clamp(140px,16vw,220px)",
          height: "clamp(140px,16vw,220px)",
          top: "30%",
          right: "4%",
          opacity: 0,
          transform: "translate(16vw,8vh) rotate(4deg)",
          transition: "transform 1s cubic-bezier(0.215,0.61,0.355,1) 0.2s, opacity 0.6s ease 0.2s",
        }}
        aria-hidden="true"
      >
        <div
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: "url('/images/high-end-flower-hero.jpg')" }}
        />
      </div>

      {/* 丸型写真 — 4 (左下) */}
      <div
        className="sf-photo absolute overflow-hidden rounded-[12%]"
        data-rot="-5"
        style={{
          width: "clamp(100px,12vw,170px)",
          height: "clamp(100px,12vw,170px)",
          bottom: "10%",
          left: "8%",
          opacity: 0,
          transform: "translate(-16vw,16vh) rotate(-5deg)",
          transition: "transform 1s cubic-bezier(0.215,0.61,0.355,1) 0.3s, opacity 0.6s ease 0.3s",
        }}
        aria-hidden="true"
      >
        <div
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: "url('/images/wedding-cake-hero.jpg')" }}
        />
      </div>

      {/* 丸型写真 — 5 (右下) */}
      <div
        className="sf-photo absolute overflow-hidden rounded-full hidden md:block"
        data-rot="7"
        style={{
          width: "clamp(80px,9vw,128px)",
          height: "clamp(110px,13vw,175px)",
          bottom: "9%",
          right: "18%",
          opacity: 0,
          transform: "translate(14vw,14vh) rotate(7deg)",
          transition: "transform 1s cubic-bezier(0.215,0.61,0.355,1) 0.4s, opacity 0.6s ease 0.4s",
        }}
        aria-hidden="true"
      >
        <div
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: "url('/images/sugar-cake-hero.jpg')" }}
        />
      </div>

      {/* センターテキスト */}
      <div className="relative z-10 text-center select-none px-4">
        {/* mini logo */}
        <p
          className="text-[11px] tracking-[0.28em] uppercase text-[#7a6455] mb-6 font-sans-jp"
          style={{ fontFamily: "var(--font-sans-jp), sans-serif" }}
        >
          Sugar Flower Lesson
        </p>

        {/* メイン見出し */}
        <h1
          className="font-editorial leading-[0.9] tracking-[0.04em] m-0"
          style={{
            fontFamily: "var(--font-heading), serif",
            fontSize: "clamp(56px, 13vw, 200px)",
            fontWeight: 700,
            color: "#1a1917",
          }}
          aria-label="シュガーフラワー講座"
        >
          <span className="block overflow-hidden pb-[0.04em]">
            {"SUGAR".split("").map((ch, i) => (
              <span
                key={i}
                className="sf-char inline-block"
                style={{
                  transform: "translateY(110%)",
                  opacity: 0,
                  transition: `transform 0.8s cubic-bezier(0.075,0.82,0.165,1) ${i * 0.08}s, opacity 0.4s ease`,
                }}
              >
                {ch}
              </span>
            ))}
          </span>
          <span className="block overflow-hidden pb-[0.04em]">
            {"FLOWER".split("").map((ch, i) => (
              <span
                key={i}
                className="sf-char inline-block"
                style={{
                  transform: "translateY(110%)",
                  opacity: 0,
                  transition: `transform 0.8s cubic-bezier(0.075,0.82,0.165,1) ${(i + 5) * 0.08}s, opacity 0.4s ease`,
                  background: "linear-gradient(135deg, #c8a464 0%, #e8ce94 48%, #a8843c 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {ch}
              </span>
            ))}
          </span>
        </h1>

        {/* サブタイトル */}
        <p
          className="mt-6 text-[clamp(12px,1.2vw,16px)] tracking-[0.24em] text-[#7a6455]"
          style={{ fontFamily: "var(--font-serif-jp), serif" }}
        >
          シュガーフラワー講座
        </p>

        {/* ISSUE表示 */}
        <div
          className="mt-3 flex justify-center gap-8 text-[9px] tracking-[0.2em] uppercase text-[#b8a08a]"
          style={{ fontFamily: "var(--font-heading), serif" }}
        >
          <span>No.01–06</span>
          <span>All Courses</span>
          <span>2025–2026</span>
        </div>
      </div>

      {/* スクロールヒント */}
      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
        <div className="w-px h-10 bg-gradient-to-b from-transparent to-[#a8885a] animate-pulse" />
        <span
          className="text-[8px] tracking-[0.22em] uppercase text-[#a8885a]"
          style={{ fontFamily: "var(--font-heading), serif" }}
        >
          Scroll
        </span>
      </div>
    </section>
  );
}
