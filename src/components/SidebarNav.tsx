"use client";

import { useEffect, useState } from "react";
import type { Lesson } from "@/lib/lessons";

interface Props {
  lessons: Lesson[];
}

export function SidebarNav({ lessons }: Props) {
  const [activeId, setActiveId] = useState<string>(lessons[0]?.id ?? "");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    lessons.forEach((lesson) => {
      const el = document.getElementById(lesson.id);
      if (!el) return;

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveId(lesson.id);
          }
        },
        {
          rootMargin: "-30% 0px -60% 0px",
          threshold: 0,
        }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, [lessons]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <aside
      className="hidden md:flex fixed right-0 top-0 h-full z-50 flex-col"
      style={{
        width: "clamp(44px, 4vw, 60px)",
        backgroundColor: "var(--sf-sidebar-bg, #d6d2cc)",
        borderLeft: "1px solid var(--sf-border, #c8c4be)",
      }}
      aria-label="講座ナビゲーション"
    >
      {/* 縦書きラベル */}
      <div className="flex-1 flex flex-col items-center justify-start pt-10 gap-6">
        {/* SUGAR FLOWER 縦書き */}
        <p
          className="text-[7px] tracking-[0.3em] uppercase text-[#6b6860] select-none"
          style={{
            fontFamily: "var(--font-heading), serif",
            writingMode: "vertical-rl",
            textOrientation: "mixed",
            letterSpacing: "0.4em",
          }}
        >
          Sugar Flower Lesson
        </p>

        {/* 区切り線 */}
        <div className="w-px h-8 bg-[#c8c4be]" />

        {/* ナビアイテム */}
        <nav className="flex flex-col items-center gap-4">
          {lessons.map((lesson) => {
            const isActive = activeId === lesson.id;
            return (
              <button
                key={lesson.id}
                onClick={() => scrollTo(lesson.id)}
                className="flex flex-col items-center gap-1 group"
                aria-label={lesson.name}
                title={lesson.name}
              >
                {/* 番号 */}
                <span
                  className={`text-[9px] transition-colors duration-300 ${
                    isActive
                      ? "text-[#c8271b]"
                      : "text-[#6b6860] group-hover:text-[#1a1917]"
                  }`}
                  style={{ fontFamily: "var(--font-heading), serif", fontWeight: isActive ? 700 : 400 }}
                >
                  {lesson.num}
                </span>
                {/* アクティブインジケーター */}
                <span
                  className={`block w-px transition-all duration-300 ${
                    isActive ? "h-6 bg-[#c8271b]" : "h-3 bg-[#c8c4be] group-hover:bg-[#6b6860]"
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* INFORMATION */}
        <div className="mt-4 flex flex-col items-center gap-1">
          <div className="w-px h-6 bg-[#c8c4be]" />
          <span
            className="text-[6px] tracking-[0.2em] uppercase text-[#b8a08a]"
            style={{
              fontFamily: "var(--font-heading), serif",
              writingMode: "vertical-rl",
            }}
          >
            Info
          </span>
        </div>
      </div>

      {/* PAGE TOP ボタン */}
      <div className="flex flex-col items-center pb-8 pt-4 border-t border-[#c8c4be]">
        <button
          onClick={scrollToTop}
          className="flex flex-col items-center gap-1 group"
          aria-label="ページトップへ"
        >
          <svg
            width="10"
            height="10"
            viewBox="0 0 10 10"
            fill="none"
            className="text-[#6b6860] group-hover:text-[#1a1917] transition-colors"
          >
            <path d="M5 8V2M2 5l3-3 3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span
            className="text-[6px] tracking-[0.2em] uppercase text-[#6b6860] group-hover:text-[#1a1917] transition-colors"
            style={{
              fontFamily: "var(--font-heading), serif",
              writingMode: "vertical-rl",
            }}
          >
            Top
          </span>
        </button>
      </div>
    </aside>
  );
}
