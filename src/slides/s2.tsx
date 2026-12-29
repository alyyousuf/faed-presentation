import type { CSSProperties } from "react";
import { Abs, C, H, Icon, IconBadge, IMG, Img, Kicker, Slide, d } from "../ui";

/* ───────────────────────── SLIDE 05 · DATA GAP ───────────────────────── */
export function S05() {
  const gaps = [
    "اختلاف أساليب التوثيق",
    "محدودية بيانات الاستلام القابلة للمقارنة",
    "خلط بين المستلَم والمشترى والموزَّع",
    "ضعف وضوح الكميات الفعلية",
    "صعوبة قياس القيمة الاجتماعية والاقتصادية",
  ];
  const fields = [
    ["فئة المواد", "layers"],
    ["الجمعية المستلمة", "building"],
    ["الموقع الجغرافي", "pin"],
    ["حالة الطلب", "clock"],
    ["الكميات المستلمة المؤكدة", "box"],
    ["تاريخ الإنجاز", "calendar"],
  ];
  const kpis = [
    ["الطلبات المكتملة", "check"],
    ["الكميات المستلمة المؤكدة", "box"],
    ["التوزيع الجغرافي", "pin"],
    ["القيمة الموثقة للمواد", "coins"],
  ];
  const Arrow = ({ x, dl }: { x: number; dl: number }) => (
    <Abs style={{ right: x, top: 520 }}>
      <div className="rv-pop rounded-full flex items-center justify-center shadow-float" style={{ width: 78, height: 78, background: C.gold, ...d(dl) }}>
        <Icon n="arrow" size={44} color="#fff" sw={2.6} />
      </div>
    </Abs>
  );
  return (
    <Slide n={5} bg="#fff">
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,#fff 0%,#F2F8F4 100%)" }} />
      <Abs style={{ right: 80, top: 56, width: 1760 }}>
        <Kicker>فجوة البيانات والتوثيق</Kicker>
        <H size={64} className="mt-3">ما لا يُقاس يصعب تطويره</H>
        <p className="rv text-[28px] mt-2 font-semibold" style={{ color: "#4a5a55", ...d(0.3) }}>
          المعلومات المنشورة عن التبرعات العينية المستلمة فعليًا لدى الجمعيات ما زالت مجزأة.
        </p>
      </Abs>

      {/* Stage 1 : fragmented */}
      <Abs style={{ right: 80, top: 290, width: 500, height: 560 }}>
        <div className="rv-fade text-[30px] font-black mb-4 flex items-center gap-3" style={{ color: "#6B7A75", ...d(0.3) }}>
          <span className="w-12 h-12 rounded-full flex items-center justify-center text-white" style={{ background: "#8FA19B" }}>1</span>
          سجلات مجزأة
        </div>
        <div className="relative" style={{ height: 480 }}>
          {gaps.map((t, i) => (
            <div key={i} className="rv-pop absolute bg-white rounded-[16px] px-5 flex items-center gap-4 shadow-float"
              style={{ right: [0, 40, 6, 36, 14][i], top: i * 94, width: 450, height: 82, transform: `rotate(${[-2.5, 2, -1.5, 2.5, -1][i]}deg)`, border: "2px dashed #9FB0AA", ...d(0.5 + i * 0.12) }}>
              <Icon n="file" size={34} color="#8FA19B" />
              <span className="text-[24px] font-bold leading-tight" style={{ color: "#44524E" }}>{t}</span>
            </div>
          ))}
        </div>
      </Abs>
      <Arrow x={597} dl={1.0} />

      {/* Stage 2 : structured */}
      <Abs style={{ right: 690, top: 290, width: 500, height: 560 }}>
        <div className="rv-fade text-[30px] font-black mb-4 flex items-center gap-3" style={{ color: C.emerald, ...d(0.9) }}>
          <span className="w-12 h-12 rounded-full flex items-center justify-center text-white" style={{ background: C.emerald }}>2</span>
          بيانات رقمية منظمة
        </div>
        <div className="rv rounded-[30px] bg-white shadow-float overflow-hidden" style={{ height: 480, ...d(1.1) }}>
          <div className="g-emerald text-white px-6 flex items-center gap-3" style={{ height: 72 }}>
            <Icon n="database" size={34} color={C.gold} />
            <span className="text-[26px] font-bold">سجل الطلب عبر المنصة</span>
          </div>
          {fields.map(([t, ic], i) => (
            <div key={i} className="rv-r flex items-center gap-4 px-6" style={{ height: 68, background: i % 2 ? "#F4F9F6" : "#fff", ...d(1.3 + i * 0.1) }}>
              <Icon n={ic} size={30} color={C.emerald} />
              <span className="text-[23px] font-bold flex-1 whitespace-nowrap" style={{ color: C.navy }}>{t}</span>
              <span className="w-24 h-3 rounded-full" style={{ background: "#D6E6DD" }} />
            </div>
          ))}
        </div>
      </Abs>
      <Arrow x={1206} dl={1.9} />

      {/* Stage 3 : indicators */}
      <Abs style={{ right: 1300, top: 290, width: 540, height: 560 }}>
        <div className="rv-fade text-[30px] font-black mb-4 flex items-center gap-3" style={{ color: C.navy, ...d(1.9) }}>
          <span className="w-12 h-12 rounded-full flex items-center justify-center text-white" style={{ background: C.navy }}>3</span>
          مؤشرات قابلة للقياس
        </div>
        <div className="grid grid-cols-2 gap-4" style={{ height: 480 }}>
          {kpis.map(([t, ic], i) => (
            <div key={i} className="rv-pop rounded-[26px] g-navy-em text-white p-5 flex flex-col justify-between" style={d(2.1 + i * 0.15)}>
              <IconBadge n={ic} size={58} bg="rgba(213,168,79,.22)" color={C.gold} />
              <div className="text-[24px] font-bold leading-snug">{t}</div>
              <div className="text-[20px] font-semibold px-3 py-1 rounded-full self-start" style={{ background: "rgba(255,255,255,.14)", color: "#F3D58D" }}>تُقاس بعد التشغيل</div>
            </div>
          ))}
        </div>
      </Abs>

      <Abs style={{ right: 80, top: 880, width: 1760, height: 110 }}>
        <div className="rv h-full rounded-[24px] bg-white shadow-float flex items-center gap-6 px-8" style={{ borderRight: `8px solid ${C.gold}`, ...d(2.6) }}>
          <IconBadge n="database" size={60} bg={C.mint} />
          <div className="text-[26px] font-semibold leading-snug flex-1">
            <b style={{ color: C.emerald }}>مساهمة فائض المقترحة: </b>
            سجل رقمي للطلبات المعالَجة عبر المنصة يُحسّن التوثيق.
            <span style={{ color: "#8A6516" }}> ولا تدّعي المنصة حاليًا وجود سجل وطني رسمي.</span>
          </div>
        </div>
      </Abs>
    </Slide>
  );
}

/* ───────────────────────── Phone mockup (slide 6) ───────────────────────── */
function Phone() {
  const cats = [["shirt", "ملابس"], ["sofa", "أثاث"], ["washer", "أجهزة"], ["laptop", "إلكترونيات"], ["apple", "غذاء"], ["book", "ورق"]];
  return (
    <div className="relative" style={{ width: 360, height: 730 }}>
      <div className="absolute inset-0 rounded-[56px] shadow-dark" style={{ background: "linear-gradient(145deg,#2a3b46,#0c1820)", padding: 12 }}>
        <div className="relative w-full h-full rounded-[44px] overflow-hidden" style={{ background: C.off }}>
          {/* header */}
          <div className="g-emerald text-white px-5 pt-9 pb-4">
            <div className="flex items-center justify-between">
              <span className="text-[30px] font-black" style={{ color: C.gold }}>فائض</span>
              <Icon n="user" size={26} color="#fff" />
            </div>
            <div className="mt-3 bg-white rounded-full px-4 py-2 flex items-center gap-2 text-[15px]" style={{ color: "#6b7b76" }}>
              <Icon n="search" size={18} color="#6b7b76" /> ابحث عن جمعية مرخصة قريبة…
            </div>
          </div>
          <div className="px-4 pt-3">
            <div className="text-[16px] font-extrabold" style={{ color: C.navy }}>نوع الفائض</div>
            <div className="grid grid-cols-3 gap-2 mt-2">
              {cats.map(([ic, t], i) => (
                <div key={i} className="rounded-2xl flex flex-col items-center justify-center py-2 text-[13px] font-bold" style={{ background: i === 0 ? C.emerald : C.mint, color: i === 0 ? "#fff" : C.emerald }}>
                  <Icon n={ic} size={26} color={i === 0 ? "#fff" : C.emerald} />
                  {t}
                </div>
              ))}
            </div>
            {/* mini map */}
            <div className="mt-3 rounded-2xl relative overflow-hidden" style={{ height: 120, background: "linear-gradient(135deg,#d5ebdf,#bfe0cf)" }}>
              <svg width="100%" height="100%" viewBox="0 0 320 120">
                <path d="M0 80 C60 40 120 110 190 60 S290 30 320 50" stroke="#fff" strokeWidth="6" fill="none" />
                <path d="M40 0 L90 120" stroke="#fff" strokeWidth="4" />
              </svg>
              {[[220, 30], [110, 62], [260, 80]].map(([x, y], i) => (
                <div key={i} className="absolute" style={{ left: x - 14, top: y - 14 }}>
                  <Icon n="pin" size={30} color={i === 1 ? C.gold : C.emerald} sw={2} />
                </div>
              ))}
            </div>
            <div className="text-[16px] font-extrabold mt-3" style={{ color: C.navy }}>جمعيات مرخصة قريبة</div>
            {[0, 1].map((i) => (
              <div key={i} className="mt-2 bg-white rounded-2xl px-3 py-2 flex items-center gap-3 shadow-sm">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: C.mint }}>
                  <Icon n="building" size={24} color={C.emerald} />
                </div>
                <div className="flex-1">
                  <div className="h-3 rounded-full w-28" style={{ background: "#CFE0D7" }} />
                  <div className="h-2.5 rounded-full w-20 mt-2" style={{ background: "#E3ECE7" }} />
                </div>
                <div className="flex items-center gap-1 text-[12px] font-bold px-2 py-1 rounded-full" style={{ background: "#E8F2C4", color: "#5C7A0A" }}>
                  <Icon n="shield" size={14} color="#5C7A0A" sw={2.2} /> مرخّصة
                </div>
              </div>
            ))}
            <div className="mt-3 rounded-full text-center text-white font-bold text-[17px] py-3 g-gold">طلب استلام</div>
          </div>
        </div>
      </div>
      <div className="absolute left-1/2 -translate-x-1/2 rounded-full" style={{ top: 20, width: 90, height: 22, background: "#0c1820" }} />
    </div>
  );
}

/* ───────────────────────── SLIDE 06 · SOLUTION ───────────────────────── */
export function S06() {
  const feats: [string, string, string][] = [
    ["دليل موحّد للجمعيات", "مرجع واحد للجهات المرخصة", "building"],
    ["بحث بالموقع ونوع المادة", "مطابقة جغرافية وبحسب الفئة", "search"],
    ["عرض اختصاصات الجمعيات", "الفئات المسموح باستلامها", "layers"],
    ["تحديد نقاط التسليم", "اكتشاف أقرب نقطة استلام", "pin"],
    ["تيسير طلبات الاستلام", "طلب رقمي مباشر للجمعية", "hand"],
    ["تتبّع الطلبات وتوثيق الاستلام", "حالة الطلب وسجل الإنجاز", "clipboard"],
  ];
  const col = (items: typeof feats, side: "r" | "l", start: number) =>
    items.map(([t, s, ic], i) => (
      <div key={t} className={`${side === "r" ? "rv-r" : "rv"} absolute flex items-center gap-5 rounded-[28px] px-6 bg-white shadow-float`}
        style={{ [side === "r" ? "right" : "left"]: 80, top: 225 + i * 215, width: 560, height: 180, borderTop: `5px solid ${i % 2 ? C.gold : C.green}`, ...d(0.3 + (start + i) * 0.2) } as CSSProperties}>
        <IconBadge n={ic} size={84} bg="linear-gradient(135deg,#075E47,#0b7a5c)" color="#fff" round={false} />
        <div>
          <div className="text-[30px] font-extrabold leading-tight" style={{ color: C.navy }}>{t}</div>
          <div className="text-[23px] mt-1" style={{ color: "#5b6b66" }}>{s}</div>
        </div>
        <div className="absolute font-black text-[22px] w-10 h-10 rounded-full flex items-center justify-center text-white" style={{ background: C.emerald, top: -20, [side === "r" ? "left" : "right"]: 24 } as CSSProperties}>{start + i + 1}</div>
      </div>
    ));
  return (
    <Slide n={6} bg="#fff">
      <div className="absolute inset-0" style={{ background: `radial-gradient(900px 700px at 50% 55%,${C.mint},#fff 70%)` }} />
      <Abs style={{ right: 80, top: 50, width: 1760 }}>
        <Kicker>الحل الرقمي</Kicker>
        <H size={52} className="mt-2">فائض.. منصة واحدة تربط أصحاب الفائض بالجهات المرخصة</H>
      </Abs>
      {/* connector lines */}
      <svg className="absolute inset-0 pointer-events-none" width="1920" height="1080">
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <path d={`M ${1920 - 640} ${315 + i * 215} C 1400 ${315 + i * 215}, 1250 ${i === 1 ? 560 : 560 + (i - 1) * 140}, 1140 ${560 + (i - 1) * 140}`} fill="none" stroke={C.gold} strokeWidth="2.5" className="draw" style={{ "--len": 700, "--d": `${0.6 + i * 0.15}s` } as CSSProperties} />
            <path d={`M 640 ${315 + i * 215} C 520 ${315 + i * 215}, 670 ${560 + (i - 1) * 140}, 780 ${560 + (i - 1) * 140}`} fill="none" stroke={C.gold} strokeWidth="2.5" className="draw" style={{ "--len": 700, "--d": `${0.9 + i * 0.15}s` } as CSSProperties} />
          </g>
        ))}
      </svg>
      {col(feats.slice(0, 3), "r", 0)}
      {col(feats.slice(3), "l", 3)}
      <Abs style={{ left: 780, top: 165 }}>
        <div className="rv-pop float" style={d(0.3)}><Phone /></div>
      </Abs>
      <Abs style={{ left: 1170, top: 150 }}>
        <div className="rv-fade rounded-full px-5 py-2 text-[20px] font-bold" style={{ background: C.navy, color: "#fff", ...d(1) }}>واجهة مفاهيمية</div>
      </Abs>
      <Abs style={{ right: 80, top: 932, width: 1760, height: 74 }}>
        <div className="rv h-full rounded-[24px] g-navy-em flex items-center justify-center gap-4 text-white text-[31px] font-extrabold" style={d(1.5)}>
          <Icon n="link" size={38} color={C.gold} />
          فائض لا يستبدل الجمعيات ولا ينافسها، بل يسهّل الوصول إليها.
        </div>
      </Abs>
    </Slide>
  );
}

/* ───────────────────────── SLIDE 07 · CATEGORIES ───────────────────────── */
export function S07() {
  const cats = [
    ["الملابس والمنسوجات", IMG.textiles, "shirt"],
    ["الأثاث والمفروشات", IMG.furniture, "sofa"],
    ["الأجهزة الكهربائية", IMG.appliances, "washer"],
    ["الأجهزة الإلكترونية", IMG.electronics, "laptop"],
    ["الفائض الغذائي المناسب", IMG.food, "apple"],
    ["الورق والكتب والمواد المنزلية", IMG.paper, "book"],
  ];
  const cx = 600, cy = 520, R = 335, D = 210;
  return (
    <Slide n={7} bg="#F4F8F5">
      <div className="absolute inset-0" style={{ background: "linear-gradient(120deg,#fff 0%,#E7F5ED 100%)" }} />
      {/* orbit */}
      <svg className="absolute inset-0" width="1920" height="1080">
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.emerald} strokeOpacity=".25" strokeWidth="2" strokeDasharray="3 10" />
        <circle cx={cx} cy={cy} r={R - 120} fill="none" stroke={C.gold} strokeOpacity=".4" strokeWidth="1.5" />
        {cats.map((_, i) => {
          const a = ((-90 + i * 60) * Math.PI) / 180;
          return <line key={i} x1={cx + (R - 120) * Math.cos(a)} y1={cy + (R - 120) * Math.sin(a)} x2={cx + R * Math.cos(a)} y2={cy + R * Math.sin(a)} stroke={C.gold} strokeWidth="2" />;
        })}
      </svg>
      {/* hub */}
      <Abs style={{ left: cx - 120, top: cy - 120 }}>
        <div className="rv-pop rounded-full g-emerald flex flex-col items-center justify-center shadow-float" style={{ width: 240, height: 240, border: `6px solid ${C.gold}`, ...d(0.2) }}>
          <div className="text-gold-grad font-black text-[78px] leading-none">فائض</div>
          <div className="text-white text-[22px] font-semibold mt-1">منصة واحدة</div>
        </div>
      </Abs>
      {cats.map(([t, img, ic], i) => {
        const a = ((-90 + i * 60) * Math.PI) / 180;
        const x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
        return (
          <Abs key={i} style={{ left: x - D / 2, top: y - D / 2, width: D, height: D }}>
            <div className="rv-pop relative w-full h-full" style={d(0.4 + i * 0.15)}>
              <Img src={img as string} className="w-full h-full rounded-full shadow-float" style={{ border: "6px solid #fff" }} />
              <IconBadge n={ic as string} size={66} bg={C.emerald} color="#fff" className="absolute" style={{ right: -8, top: -8, border: "4px solid #fff" }} />
              <div className="absolute left-1/2 -translate-x-1/2 text-center rounded-[18px] px-4 py-2 text-[22px] font-extrabold leading-tight text-white shadow-float" style={{ bottom: -34, width: 250, background: i % 2 ? C.navy : C.emerald }}>
                {t}
              </div>
            </div>
          </Abs>
        );
      })}

      {/* right column */}
      <Abs style={{ right: 80, top: 80, width: 780 }}>
        <Kicker>فئات الفائض العيني</Kicker>
        <H size={58} className="mt-3">منصة واحدة لمختلف صور الفائض العيني</H>
      </Abs>
      <Abs style={{ right: 80, top: 380, width: 780 }}>
        <div className="rv rounded-[30px] g-navy-em text-white p-8 shadow-float" style={d(0.8)}>
          <div className="flex items-center gap-4">
            <IconBadge n="shield" size={68} bg="rgba(213,168,79,.25)" color={C.gold} />
            <div className="text-[30px] font-extrabold" style={{ color: "#F3D58D" }}>قاعدة المطابقة</div>
          </div>
          <p className="text-[29px] font-semibold leading-relaxed mt-4">
            تظهر كل جمعية فقط ضمن الفئات التي تدخل في نطاق أنشطتها المرخّصة.
          </p>
        </div>
        <div className="rv rounded-[30px] bg-white shadow-float p-7 mt-6" style={d(1.1)}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Icon n="building" size={40} color={C.emerald} />
              <span className="text-[26px] font-extrabold" style={{ color: C.navy }}>مثال توضيحي لجمعية مرخصة</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 mt-4">
            {[["الملابس", true], ["الأثاث", true], ["الأجهزة الإلكترونية", false], ["الفائض الغذائي", false]].map(([t, ok], i) => (
              <span key={i} className="flex items-center gap-2 rounded-full px-5 py-2 text-[23px] font-bold" style={{ background: ok ? "#E8F2C4" : "#ECEFEE", color: ok ? "#4A6608" : "#8A9692", textDecoration: ok ? "none" : "line-through" }}>
                <Icon n={ok ? "check" : "x"} size={22} sw={3} />
                {t}
              </span>
            ))}
          </div>
          <div className="text-[20px] mt-3" style={{ color: "#6b7b76" }}>تظهر في نتائج الفئات المحددة بالأخضر فقط.</div>
        </div>
      </Abs>
    </Slide>
  );
}

/* ───────────────────────── SLIDE 08 · JOURNEY ───────────────────────── */
function MiniPhone({ k }: { k: number }) {
  const bar = (w: number, c = "#D3E3DA") => <div className="h-[7px] rounded-full" style={{ width: w, background: c }} />;
  return (
    <div className="rounded-[22px] shrink-0 p-[5px]" style={{ width: 118, height: 196, background: "#16262F" }}>
      <div className="w-full h-full rounded-[18px] overflow-hidden flex flex-col" style={{ background: C.off }}>
        <div className="g-emerald flex items-center justify-between px-2" style={{ height: 30 }}>
          <span className="text-[11px] font-black" style={{ color: C.gold }}>فائض</span>
          <span className="w-3 h-3 rounded-full bg-white/60" />
        </div>
        <div className="flex-1 p-2 flex flex-col gap-2 items-center justify-center">
          {k === 0 && (<><div className="w-10 h-10 rounded-full g-emerald flex items-center justify-center"><Icon n="user" size={22} color="#fff" /></div>{bar(80)}{bar(80)}<div className="w-20 h-6 rounded-full g-gold" /></>)}
          {k === 1 && (<div className="grid grid-cols-2 gap-1.5 w-full">{["shirt", "sofa", "washer", "laptop"].map((ic, i) => (<div key={i} className="rounded-lg flex items-center justify-center" style={{ height: 36, background: i === 0 ? C.emerald : C.mint }}><Icon n={ic} size={18} color={i === 0 ? "#fff" : C.emerald} /></div>))}<div className="col-span-2 rounded-lg flex items-center justify-center gap-1 text-[10px] font-bold" style={{ height: 24, background: "#E8F2C4", color: "#4A6608" }}><Icon n="pin" size={12} /> موقعك</div></div>)}
          {k === 2 && [0, 1, 2].map((i) => (<div key={i} className="w-full bg-white rounded-lg flex items-center gap-1.5 p-1.5 shadow-sm"><Icon n="building" size={16} color={C.emerald} /><div className="flex-1 flex flex-col gap-1">{bar(40)}{bar(28, "#E6EEE9")}</div><Icon n="shield" size={14} color={C.green} sw={2.4} /></div>))}
          {k === 3 && (<><div className="w-full rounded-lg relative" style={{ height: 70, background: "linear-gradient(135deg,#d5ebdf,#bfe0cf)" }}><div className="absolute" style={{ right: 36, top: 18 }}><Icon n="pin" size={26} color={C.emerald} sw={2.2} /></div></div><div className="w-full h-6 rounded-full g-gold" /></>)}
          {k === 4 && (<><Icon n="building" size={44} color={C.emerald} /><div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: C.mint }}><Icon n="box" size={28} color={C.emerald} /></div>{bar(60)}</>)}
          {k === 5 && (<><div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: C.green }}><Icon n="check" size={24} color={C.navy} sw={3} /></div><div className="flex items-end gap-1.5" style={{ height: 44 }}>{[18, 30, 24, 40].map((h, i) => (<div key={i} className="w-3 rounded-t" style={{ height: h, background: i === 3 ? C.gold : C.emerald }} />))}</div>{bar(70)}</>)}
        </div>
      </div>
    </div>
  );
}

export function S08() {
  const steps: [string, string][] = [
    ["الدخول إلى التطبيق", "mobileapp"],
    ["تحديد نوع الفائض والموقع", "pin"],
    ["عرض الجمعيات المرخصة المناسبة", "shield"],
    ["اختيار نقطة التسليم أو طلب الاستلام", "hand"],
    ["استلام المواد بواسطة الجمعية", "building"],
    ["توثيق الاستلام وقياس الأثر", "chart"],
  ];
  const nodeX = (i: number) => 1693 - 293 * i;
  const nodeY = (i: number) => (i % 2 === 0 ? 500 : 575);
  let path = `M 1900 ${nodeY(0)}`;
  path += ` L ${nodeX(0)} ${nodeY(0)}`;
  for (let i = 1; i < 6; i++) {
    const x0 = nodeX(i - 1), x1 = nodeX(i), mx = (x0 + x1) / 2;
    path += ` C ${mx} ${nodeY(i - 1)}, ${mx} ${nodeY(i)}, ${x1} ${nodeY(i)}`;
  }
  path += ` L 20 ${nodeY(5)}`;
  return (
    <Slide n={8} dark>
      <Abs style={{ right: 80, top: 46, width: 1000 }}>
        <Kicker dark>رحلة المستخدم</Kicker>
        <H size={60} dark className="mt-2">كيف يعمل تطبيق فائض؟</H>
      </Abs>
      <Abs style={{ left: 80, top: 70, width: 620 }}>
        <p className="rv text-[28px] font-semibold leading-snug text-left" style={{ color: "#CFE9DC", direction: "rtl", textAlign: "right", ...d(0.3) }}>
          ست خطوات من تحديد الفائض إلى توثيق الاستلام
        </p>
      </Abs>
      <svg className="absolute inset-0" width="1920" height="1080">
        <path d={path} fill="none" stroke={C.gold} strokeOpacity=".25" strokeWidth="14" strokeLinecap="round" />
        <path d={path} fill="none" stroke={C.gold} strokeWidth="3" strokeDasharray="10 12" className="flow" />
      </svg>
      {steps.map(([t, ic], i) => {
        const up = i % 2 === 0;
        const cardCx = Math.min(1610, Math.max(310, nodeX(i)));
        const nx = nodeX(i), ny = nodeY(i);
        return (
          <div key={i}>
            <Abs style={{ left: nx, top: up ? 430 - 0 : ny + 50, width: 0 }}>
              <div style={{ position: "absolute", left: -1.5, top: up ? -30 + 0 : -2, width: 3, height: up ? ny - 48 - 430 + 30 : 46, background: C.gold, opacity: 0.6 }} />
            </Abs>
            <Abs style={{ left: nx - 48, top: ny - 48 }}>
              <div className="rv-pop rounded-full flex items-center justify-center shadow-dark" style={{ width: 96, height: 96, background: "linear-gradient(135deg,#F3D58D,#D5A84F)", border: "5px solid #0a4a39", ...d(0.5 + i * 0.25) }}>
                <Icon n={ic} size={46} color={C.navy} sw={2} />
              </div>
            </Abs>
            <Abs style={{ left: cardCx - 230, top: up ? 205 : 640, width: 460, height: 225 }}>
              <div className="rv h-full rounded-[28px] flex items-center gap-4 px-5 backdrop-blur" style={{ background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.22)", ...d(0.6 + i * 0.25) }}>
                <div className="flex-1">
                  <div className="font-black text-[64px] leading-none text-gold-grad">{String(i + 1).padStart(2, "0")}</div>
                  <div className="text-[27px] font-extrabold leading-snug mt-1 text-white">{t}</div>
                </div>
                <MiniPhone k={i} />
              </div>
            </Abs>
          </div>
        );
      })}
      <Abs style={{ right: 80, top: 905, width: 1760, height: 86 }}>
        <div className="rv h-full rounded-[24px] flex items-center gap-5 px-8" style={{ background: "rgba(213,168,79,.15)", border: `1.5px solid ${C.gold}`, ...d(2.2) }}>
          <IconBadge n="building" size={58} bg={C.gold} color="#fff" />
          <div className="text-[28px] font-bold text-white">
            الجمعية هي التي تستلم المواد فعليًا، أمّا <span style={{ color: C.gold }}>فائض</span> فيسهّل المسار الرقمي.
          </div>
        </div>
      </Abs>
    </Slide>
  );
}
