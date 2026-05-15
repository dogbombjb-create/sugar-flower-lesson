"use client";

import { useEffect, useState } from "react";
import type { Lesson } from "@/lib/lessons";

interface Props {
  lessons: Lesson[];
}

export function MobileNav({ lessons }: Props) {
  const [activeId, setActiveId] = useState<string>(lessons[0]?.id ?? "");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // スクロール位置が100px超えたら表示
    const onScroll = () => setVisible(window.scrollY > 100);
    window.addEventListener("scroll", onScroll, { passive: true });

    // IntersectionObserver for active section
    const observers: IntersectionObserver[] = [];
    lessons.forEach((lesson) => {
      const el = document.getElementById(lesson.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveId(lesson.id); },
        { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observers.forEach((obs) => obs.disconnect());
    };
  }, [lessons]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav
      className={`md:hidden fixed bottom-0 left-0 right-0 z-50 transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      style={{
        backgroundColor: "var(--sf-sidebar-bg, #d6d2cc)",
        borderTop: "1px solid var(--sf-border, #c8c4be)",
      }}
      aria-label="講座ナビゲーション"
    >
      <div className="flex items-center justify-around px-2 py-2">
        {lessons.map((lesson) => {
          const isActive = activeId === lesson.id;
          return (
            <button
              key={lesson.id}
              onClick={() => scrollTo(lesson.id)}
              className="flex flex-col items-center gap-0.5 px-2 py-1"
              aria-label={lesson.name}
            >
              <span
                className={`text-[10px] font-bold transition-colors ${
                  isActive ? "text-[#c8271b]" : "text-[#6b6860]"
                }`}
                style={{ fontFamily: "var(--font-heading), serif" }}
              >
                {lesson.num}
              </span>
              <span
                className={`block w-4 h-[1.5px] transition-colors ${
                  isActive ? "bg-[#c8271b]" : "bg-transparent"
                }`}
              />
            </button>
          );
        })}
      </div>
    </nav>
  );
}
