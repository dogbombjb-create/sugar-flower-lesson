import { HeroSection } from "@/components/HeroSection";
import { LessonSection } from "@/components/LessonSection";
import { SidebarNav } from "@/components/SidebarNav";
import { MobileNav } from "@/components/MobileNav";
import { lessons } from "@/lib/lessons";

export default function Home() {
  return (
    <>
      {/* 右固定サイドバー (PC) */}
      <SidebarNav lessons={lessons} />
      {/* モバイル下部ナビ */}
      <MobileNav lessons={lessons} />

      {/* メインコンテンツ（サイドバー分だけ右マージン、md以上のみ） */}
      <main
        className="relative md:mr-[clamp(44px,4vw,60px)]"
      >
        {/* KV Hero */}
        <HeroSection />

        {/* 講座セクション × 6 */}
        {lessons.map((lesson, index) => (
          <LessonSection key={lesson.id} lesson={lesson} index={index} />
        ))}

        {/* フッター */}
        <footer
          className="border-t border-[#c8c4be] px-8 md:px-16 py-12"
          style={{ backgroundColor: "var(--sf-sidebar-bg, #d6d2cc)" }}
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p
                className="text-[10px] tracking-[0.32em] uppercase text-[#1a1917] mb-1"
                style={{ fontFamily: "var(--font-heading), serif" }}
              >
                Sugar Flower Lesson
              </p>
              <p
                className="text-[12px] text-[#6b6860]"
                style={{ fontFamily: "var(--font-serif-jp), serif" }}
              >
                シュガーフラワー講座 No.01–06
              </p>
            </div>
            <div className="flex gap-8 text-[9px] tracking-[0.2em] uppercase text-[#6b6860]"
              style={{ fontFamily: "var(--font-heading), serif" }}
            >
              <span>2025–2026</span>
              <span>All Courses</span>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-[#c8c4be]">
            <p
              className="text-[9px] tracking-[0.12em] text-[#b8a08a]"
              style={{ fontFamily: "var(--font-heading), serif" }}
            >
              © 2025 Sugar Flower Lesson. All rights reserved.
            </p>
          </div>
        </footer>
      </main>
    </>
  );
}
