"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import type { Lesson } from "@/lib/lessons";

interface Props {
  lesson: Lesson;
  index: number;
}

export function LessonSection({ lesson, index }: Props) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const fadeEls = el.querySelectorAll<HTMLElement>(".anim-fade-up");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    fadeEls.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const isEven = index % 2 === 0;

  return (
    <section
      ref={sectionRef}
      id={lesson.id}
      data-lesson={lesson.id}
      className="relative w-full border-t border-[#c8c4be]"
    >
      {/* ── 見出しバー ── */}
      <div className="flex items-baseline gap-4 px-6 md:px-12 py-5 border-b border-[#c8c4be] bg-[#f5f4f0]">
        <span
          className="font-editorial text-[#c8271b] text-[11px] tracking-[0.28em] uppercase"
          style={{ fontFamily: "var(--font-heading), serif" }}
        >
          No.{lesson.num}
        </span>
        <span
          className="font-editorial text-[13px] tracking-[0.18em] text-[#6b6860] uppercase"
          style={{ fontFamily: "var(--font-heading), serif" }}
        >
          {lesson.nameEn}
        </span>
        <span className="ml-auto text-[10px] tracking-[0.15em] text-[#b8a08a] uppercase hidden md:block"
          style={{ fontFamily: "var(--font-heading), serif" }}
        >
          {lesson.tag}
        </span>
      </div>

      {/* ── 3カラムレイアウト ── */}
      <div className="flex flex-col md:flex-row min-h-[640px]">
        {/* ── 左パネル (sticky) ── */}
        <div
          className={`w-full md:w-[340px] lg:w-[380px] flex-shrink-0 border-[#c8c4be] ${
            isEven ? "md:border-r" : "md:border-l md:order-3"
          }`}
        >
          <div className="md:sticky top-0 p-5 md:p-10">
            {/* NO.X + タイトル */}
            <div className="mb-7">
              <p
                className="text-[9px] tracking-[0.32em] uppercase text-[#c8271b] mb-1"
                style={{ fontFamily: "var(--font-heading), serif" }}
              >
                No.{lesson.num}
              </p>
              <h2
                className="font-editorial text-[28px] md:text-[32px] leading-[1.05] tracking-[0.04em] text-[#1a1917]"
                style={{ fontFamily: "var(--font-heading), serif", fontWeight: 700 }}
              >
                {lesson.name.split("\n").map((line, i) => (
                  <span key={i} className="block">{line}</span>
                ))}
              </h2>
              {/* 赤アンダーライン */}
              <div className="mt-2 w-8 h-[2px] bg-[#c8271b]" />
            </div>

            {/* WISH LIST スタイル特徴 */}
            <ul className="space-y-3 mb-8">
              {lesson.wishItems.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span
                    className={`mt-[2px] w-[14px] h-[14px] flex-shrink-0 border flex items-center justify-center text-[8px] ${
                      item.checked
                        ? "bg-[#1a1917] border-[#1a1917] text-white"
                        : "border-[#c8c4be] text-transparent"
                    }`}
                  >
                    {item.checked ? "✓" : ""}
                  </span>
                  <span
                    className="text-[12px] leading-[1.6] text-[#3a3530]"
                    style={{ fontFamily: "var(--font-serif-jp), serif" }}
                  >
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>

            {/* サムネイルグリッド */}
            <div className="grid grid-cols-3 gap-1.5">
              {lesson.photos.map((photo, i) => (
                <div
                  key={i}
                  className="aspect-square overflow-hidden bg-[#e8e4df]"
                >
                  <div
                    className="w-full h-full bg-cover bg-center hover:scale-105 transition-transform duration-500"
                    style={{ backgroundImage: `url('${photo}')` }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── 中央: メイン写真 + テキスト ── */}
        <div className={`flex-1 min-w-0 ${isEven ? "" : "md:order-2"}`}>
          {/* メイン写真 */}
          <div className="anim-fade-up relative overflow-hidden" style={{ animationDelay: "0.1s" }}>
            <div
              className="w-full bg-[#e8e4df]"
              style={{ paddingBottom: "70%" }}
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url('${lesson.heroPoto}')` }}
              />
            </div>
          </div>

          {/* テキスト */}
          <div className="px-8 md:px-12 py-10 md:py-14">
            {/* リード文 */}
            <p
              className="anim-fade-up text-[18px] md:text-[22px] leading-[1.6] tracking-[0.06em] text-[#1a1917] mb-6 whitespace-pre-line"
              style={{
                fontFamily: "var(--font-serif-jp), serif",
                fontWeight: 400,
                animationDelay: "0.15s",
              }}
            >
              {lesson.lead}
            </p>
            {/* 区切り線 */}
            <div className="w-16 h-[1px] bg-[#a8885a] mb-6" />
            {/* 説明文 */}
            <p
              className="anim-fade-up text-[13px] md:text-[14px] leading-[2] tracking-[0.06em] text-[#6b6860]"
              style={{
                fontFamily: "var(--font-serif-jp), serif",
                animationDelay: "0.2s",
              }}
            >
              {lesson.description}
            </p>
          </div>
        </div>

        {/* ── 右カラム: 詳細カード (sticky) ── */}
        <div
          className={`w-full md:w-[180px] lg:w-[200px] flex-shrink-0 border-[#c8c4be] ${
            isEven ? "md:border-l" : "md:border-r md:order-1"
          }`}
        >
          <div className="md:sticky top-0 p-5 md:p-6">
            {/* タグ */}
            <p
              className="text-[8px] tracking-[0.28em] uppercase text-[#c8271b] mb-4"
              style={{ fontFamily: "var(--font-heading), serif" }}
            >
              {lesson.tag}
            </p>

            {/* 詳細情報 */}
            <dl className="space-y-5 mb-8">
              <div>
                <dt
                  className="text-[8px] tracking-[0.22em] uppercase text-[#b8a08a] mb-1"
                  style={{ fontFamily: "var(--font-heading), serif" }}
                >
                  Sessions
                </dt>
                <dd
                  className="text-[12px] text-[#1a1917]"
                  style={{ fontFamily: "var(--font-serif-jp), serif" }}
                >
                  {lesson.details.sessions}
                </dd>
              </div>
              <div>
                <dt
                  className="text-[8px] tracking-[0.22em] uppercase text-[#b8a08a] mb-1"
                  style={{ fontFamily: "var(--font-heading), serif" }}
                >
                  Level
                </dt>
                <dd
                  className="text-[12px] text-[#1a1917]"
                  style={{ fontFamily: "var(--font-serif-jp), serif" }}
                >
                  {lesson.details.level}
                </dd>
              </div>
              <div>
                <dt
                  className="text-[8px] tracking-[0.22em] uppercase text-[#b8a08a] mb-1"
                  style={{ fontFamily: "var(--font-heading), serif" }}
                >
                  Output
                </dt>
                <dd
                  className="text-[12px] text-[#1a1917]"
                  style={{ fontFamily: "var(--font-serif-jp), serif" }}
                >
                  {lesson.details.output}
                </dd>
              </div>
            </dl>

            {/* CTAボタン */}
            <a
              href="#contact"
              className="block w-full text-center py-2.5 px-4 border border-[#1a1917] text-[9px] tracking-[0.22em] uppercase text-[#1a1917] hover:bg-[#1a1917] hover:text-white transition-colors duration-300"
              style={{ fontFamily: "var(--font-heading), serif" }}
            >
              Enquire
            </a>

            {/* 区切り */}
            <div className="mt-8 pt-6 border-t border-[#c8c4be]">
              {/* レッスン番号大きく */}
              <p
                className="font-editorial text-[64px] leading-none text-[#e8e4df] select-none"
                style={{ fontFamily: "var(--font-heading), serif", fontWeight: 700 }}
              >
                {lesson.num}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
