import { useCallback, useEffect, useRef, useState } from "react";
import type { ComponentType } from "react";
import { S01, S02, S03, S04 } from "./slides/s1";
import { S05, S06, S07, S08 } from "./slides/s2";
import { S09, S10, S11, S12 } from "./slides/s3";
import { S13, S14 } from "./slides/s4";
import { S15, S16, S17 } from "./slides/s5";
import { Icon } from "./ui";

const SLIDES: ComponentType[] = [S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11, S12, S13, S14, S15, S16, S17];
const TITLES = [
  "الغلاف", "التحدي الوطني", "المشكلة الحقيقية", "الثقة والترخيص", "فجوة البيانات", "الحل الرقمي",
  "فئات الفائض", "رحلة المستخدم", "الأدوار", "أصحاب المصلحة", "المقارنة", "النموذج والاستدامة",
  "الحوكمة والخريطة", "التسويق والتوعية", "الجدوى والعائد", "الأثر والمؤشرات", "طلب التمويل",
];

function useScale() {
  const [s, setS] = useState(1);
  useEffect(() => {
    const f = () => setS(Math.min(window.innerWidth / 1920, window.innerHeight / 1080));
    f();
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);
  return s;
}

const readHash = () => {
  const n = parseInt(window.location.hash.replace("#", ""), 10);
  return Number.isFinite(n) && n >= 1 && n <= SLIDES.length ? n - 1 : 0;
};

export default function App() {
  const [i, setI] = useState(readHash);
  const [grid, setGrid] = useState(false);
  const [ui, setUi] = useState(true);
  const scale = useScale();
  const idle = useRef<number | undefined>(undefined);
  const print = new URLSearchParams(window.location.search).has("print");

  const go = useCallback((n: number) => {
    const c = Math.max(0, Math.min(SLIDES.length - 1, n));
    setI(c);
    window.history.replaceState(null, "", `#${c + 1}`);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // RTL deck: left arrow = forward, right arrow = back
      if (["ArrowLeft", "PageDown", " ", "Enter"].includes(e.key)) { e.preventDefault(); go(i + 1); }
      else if (["ArrowRight", "PageUp", "Backspace"].includes(e.key)) { e.preventDefault(); go(i - 1); }
      else if (e.key === "Home") go(0);
      else if (e.key === "End") go(SLIDES.length - 1);
      else if (e.key === "g" || e.key === "G") setGrid((g) => !g);
      else if (e.key === "Escape") setGrid(false);
      else if (e.key === "f" || e.key === "F") toggleFs();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [i, go]);

  useEffect(() => {
    const show = () => {
      setUi(true);
      window.clearTimeout(idle.current);
      idle.current = window.setTimeout(() => setUi(false), 2800);
    };
    show();
    window.addEventListener("mousemove", show);
    return () => window.removeEventListener("mousemove", show);
  }, []);

  const toggleFs = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.();
  };

  if (print) {
    return (
      <div style={{ overflow: "auto", height: "100vh", background: "#fff" }}>
        {SLIDES.map((S, k) => (
          <div key={k} style={{ width: 1920, height: 1080, position: "relative", pageBreakAfter: "always" }}>
            <S />
          </div>
        ))}
      </div>
    );
  }

  const Cur = SLIDES[i];

  return (
    <div className="fixed inset-0 overflow-hidden" dir="rtl" style={{ background: "#04130e" }}>
      {!grid && (
        <div className="absolute" style={{ width: 1920 * scale, height: 1080 * scale, left: (window.innerWidth - 1920 * scale) / 2, top: (window.innerHeight - 1080 * scale) / 2 }}>
          <div key={i} style={{ width: 1920, height: 1080, transform: `scale(${scale})`, transformOrigin: "top left", position: "absolute", left: 0, top: 0 }}>
            <Cur />
          </div>
        </div>
      )}

      {grid && (
        <div className="absolute inset-0 overflow-auto p-8" style={{ background: "#06130f" }}>
          <div className="text-white text-2xl font-black mb-6">فائض · جميع الشرائح (17)</div>
          <div className="grid gap-6" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(340px,1fr))" }}>
            {SLIDES.map((S, k) => (
              <button key={k} onClick={() => { go(k); setGrid(false); }} className="text-right group">
                <div className="relative overflow-hidden rounded-xl" style={{ aspectRatio: "16/9", outline: k === i ? "3px solid #D5A84F" : "1px solid rgba(255,255,255,.2)" }}>
                  <div style={{ width: 1920, height: 1080, transform: "scale(0.177)", transformOrigin: "top right", position: "absolute", right: 0, top: 0, pointerEvents: "none" }}>
                    <S />
                  </div>
                </div>
                <div className="text-white/80 text-sm mt-2 font-bold">{String(k + 1).padStart(2, "0")} · {TITLES[k]}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      <header aria-label="فائض - التنقل بين الشرائح" className="no-print fixed top-4 left-1/2 -translate-x-1/2 flex max-w-[calc(100vw-2rem)] items-center gap-2 overflow-x-auto rounded-full px-3 py-2 transition-opacity duration-500" style={{ background: "rgba(4,30,22,.9)", border: "1px solid rgba(213,168,79,.5)", opacity: ui || grid ? 1 : 0, zIndex: 100, backdropFilter: "blur(8px)" }}>
        <div className="flex shrink-0 items-center gap-2 border-l border-white/20 pl-3">
          <span className="text-lg font-black" style={{ color: "#D5A84F" }}>فائض</span>
          <span className="hidden whitespace-nowrap text-xs text-white/70 sm:inline">لأن العطاء يستحق الثقة</span>
        </div>
        <button aria-label="السابق" onClick={() => go(i - 1)} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/10 text-white disabled:opacity-30" disabled={i === 0}>
          <Icon n="arrow" size={22} style={{ transform: "scaleX(-1)" }} />
        </button>
        <div className="text-white font-bold text-sm min-w-[150px] text-center">
          <span style={{ color: "#D5A84F" }}>{i + 1}</span> / {SLIDES.length} · {TITLES[i]}
        </div>
        <button aria-label="التالي" onClick={() => go(i + 1)} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/10 text-white disabled:opacity-30" disabled={i === SLIDES.length - 1}>
          <Icon n="arrow" size={22} />
        </button>
        <span className="w-px h-6 bg-white/20" />
        <button aria-label="الشرائح" onClick={() => setGrid((g) => !g)} className="px-3 h-10 rounded-full text-white text-sm font-bold hover:bg-white/10">
          {grid ? "إغلاق" : "نظرة عامة"}
        </button>
        <button aria-label="ملء الشاشة" onClick={toggleFs} className="px-3 h-10 rounded-full text-white text-sm font-bold hover:bg-white/10">ملء الشاشة</button>
        <a aria-label="طباعة" href="?print=1" target="_blank" rel="noreferrer" className="px-3 h-10 rounded-full text-white text-sm font-bold hover:bg-white/10 flex items-center">طباعة / PDF</a>
      </header>
    </div>
  );
}
