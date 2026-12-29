import { useEffect, useRef, useState } from "react";
import type { ComponentType } from "react";
import { S01, S02, S03, S04 } from "./slides/s1";
import { S05, S06, S07, S08 } from "./slides/s2";
import { S09, S10, S11, S12 } from "./slides/s3";
import { S13, S14 } from "./slides/s4";
import { S15, S16, S17 } from "./slides/s5";

const SLIDES: ComponentType[] = [S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11, S12, S13, S14, S15, S16, S17];
const TITLES = [
  "الغلاف", "التحدي الوطني", "المشكلة الحقيقية", "الثقة والترخيص", "فجوة البيانات", "الحل الرقمي",
  "فئات الفائض", "رحلة المستخدم", "الأدوار", "أصحاب المصلحة", "المقارنة", "النموذج والاستدامة",
  "الحوكمة والخريطة", "التسويق والتوعية", "الجدوى والعائد", "الأثر والمؤشرات", "طلب التمويل",
];

function useScale() {
  const [s, setS] = useState(1);
  useEffect(() => {
    const f = () => setS(Math.min(window.innerWidth / 1920, 1));
    f();
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);
  return s;
}

function SlidePage({ Slide, index, scale }: { Slide: ComponentType; index: number; scale: number }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isNearViewport, setIsNearViewport] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (!("IntersectionObserver" in window)) {
      setIsNearViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsNearViewport(entry.isIntersecting),
      { rootMargin: "20% 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="slide-page" aria-label={`الشريحة ${index + 1}: ${TITLES[index]}`}>
      <div className="slide-canvas" style={{ transform: `scale(${scale})` }}>
        {isNearViewport && <Slide />}
      </div>
    </section>
  );
}

export default function App() {
  const scale = useScale();

  return (
    <main dir="rtl" style={{ minHeight: "100vh", background: "#04130e" }}>
      {SLIDES.map((Slide, index) => (
        <SlidePage key={index} Slide={Slide} index={index} scale={scale} />
      ))}
    </main>
  );
}
