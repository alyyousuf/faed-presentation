import type { CSSProperties } from "react";
import { Abs, C, H, Icon, IconBadge, IMG, Img, Kicker, Slide, Tag, d } from "../ui";
import { MAP_H, MAP_W, REGIONS } from "../regions";

const OFF: Record<string, [number, number]> = {
  "الحدود الشمالية": [95, 45],
  "الجوف": [-30, 45],
  "الباحة": [-35, 20],
  "جازان": [10, -2],
  "عسير": [25, -18],
  "مكة المكرمة": [0, -15],
  "المدينة المنورة": [10, 10],
};

/* ───────────────────────── SLIDE 13 · MAP & GOVERNANCE ───────────────────────── */
export function S13() {
  const tones = ["#075E47", "#0A7558", "#0C8A69", "#0F6E58"];
  const mapW = 900, sc = mapW / MAP_W, mapH = MAP_H * sc;
  const gov: [string, string, string, string, string][] = [
    ["الجهة الإشرافية المقترحة", "المركز الوطني لتنمية القطاع غير الربحي", "building", "مقترحة · تتطلب موافقة رسمية", "#F6EACB"],
    ["الجهة المتبنية والممولة", "الشريك الاستراتيجي الداعم للمشروع", "bank", "", ""],
    ["الجمعيات المرخصة", "جمعيات مخوّلة باستلام فئات التبرعات العينية ذات الصلة", "shield", "", ""],
  ];
  return (
    <Slide n={13} bg="#F4F8F5">
      <div className="absolute inset-0" style={{ background: "linear-gradient(120deg,#fff,#E7F5ED)" }} />
      <Abs style={{ right: 80, top: 40, width: 1760 }}>
        <Kicker>الحوكمة والتغطية الوطنية</Kicker>
        <H size={50} className="mt-2">
          <span style={{ color: C.emerald }}>2,000</span> جمعية مستهدفة في العام الأول عبر مناطق المملكة الـ<span style={{ color: C.emerald }}>13</span>
        </H>
      </Abs>

      {/* MAP */}
      <Abs style={{ left: 30, top: 170 }}>
        <svg width={mapW} height={mapH} viewBox={`0 0 ${MAP_W} ${MAP_H}`}>
          <defs>
            <filter id="ms" x="-5%" y="-5%" width="110%" height="110%">
              <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#04382b" floodOpacity=".35" />
            </filter>
          </defs>
          <g filter="url(#ms)">
            {REGIONS.map((r, i) => (
              <path key={i} d={r.d} fill={tones[i % 4]} stroke="#fff" strokeWidth="3.5" strokeLinejoin="round" className="rv-fade" style={d(0.2 + i * 0.1)} />
            ))}
          </g>
          {REGIONS.map((r, i) => (
            <g key={i} className="rv-fade" style={d(0.8 + i * 0.08)}>
              <circle cx={r.cx + (OFF[r.name]?.[0] ?? 0)} cy={r.cy - 26 + (OFF[r.name]?.[1] ?? 0)} r="9" fill={C.gold} />
              <text x={r.cx + (OFF[r.name]?.[0] ?? 0)} y={r.cy + 14 + (OFF[r.name]?.[1] ?? 0)} textAnchor="middle" fontSize="27" fontWeight="800" fill="#fff" stroke="rgba(4,56,43,.55)" strokeWidth="5" paintOrder="stroke">{r.name}</text>
            </g>
          ))}
        </svg>
      </Abs>
      

      {/* KPIs */}
      <Abs style={{ right: 80, top: 165, width: 880 }}>
        <div className="flex gap-4">
          <div className="rv-pop rounded-[30px] g-emerald text-white shadow-float px-7 py-4 relative overflow-hidden" style={{ width: 440, ...d(0.3) }}>
            <div className="absolute rounded-full" style={{ left: -60, bottom: -80, width: 240, height: 240, background: "radial-gradient(circle,rgba(213,168,79,.45),transparent 70%)" }} />
            <div className="relative font-black text-gold-grad leading-none" style={{ fontSize: 118 }}>2,000</div>
            <div className="relative text-[28px] font-bold">جمعية مؤهلة مستهدفة</div>
            <div className="relative mt-2"><Tag kind="target" dark /></div>
          </div>
          <div className="rv-pop rounded-[30px] bg-white shadow-float p-5 flex flex-col justify-between" style={{ width: 200, ...d(0.5) }}>
            <IconBadge n="pin" size={56} />
            <div><div className="font-black text-[68px] leading-none" style={{ color: C.emerald }}>13</div><div className="text-[23px] font-bold" style={{ color: C.navy }}>منطقة إدارية</div></div>
          </div>
          <div className="rv-pop rounded-[30px] g-gold text-white shadow-float p-5 flex flex-col justify-between" style={{ width: 200, ...d(0.7) }}>
            <Icon n="shield" size={56} color="#fff" sw={1.8} />
            <div><div className="font-black text-[68px] leading-none">100%</div><div className="text-[21px] font-bold leading-tight">هدف التحقق من التراخيص</div></div>
          </div>
        </div>
      </Abs>

      {/* Governance */}
      <Abs style={{ right: 80, top: 440, width: 880 }}>
        <div className="flex flex-col" style={{ gap: 0 }}>
          {gov.map(([t, s, ic, tag, tagBg], i) => (
            <div key={i}>
              <div className="rv-r flex items-center gap-5 rounded-[26px] bg-white shadow-float px-6" style={{ height: 128, borderRight: `9px solid ${[C.gold, C.navy, C.green][i]}`, ...d(0.9 + i * 0.25) }}>
                <IconBadge n={ic} size={72} bg={i === 0 ? "#F6EACB" : C.mint} color={i === 0 ? "#8A6516" : C.emerald} />
                <div className="flex-1">
                  <div className="text-[24px] font-bold" style={{ color: C.emerald }}>{["الطرف الأول", "الطرف الثاني", "الطرف الثالث"][i]} · {t}</div>
                  <div className="text-[29px] font-black leading-snug" style={{ color: C.navy }}>{s}</div>
                  {tag && <span className="inline-block mt-1 text-[18px] font-bold rounded-full px-3" style={{ background: tagBg, color: "#8A6516" }}>{tag}</span>}
                </div>
              </div>
              {i < 2 && (
                <div className="flex justify-center" style={{ height: 30 }}>
                  <svg width="30" height="30"><path d="M15 0 V24 M7 16 L15 26 L23 16" stroke={C.gold} strokeWidth="3" fill="none" strokeLinecap="round" /></svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </Abs>

      <Abs style={{ right: 80, top: 925, width: 1760, height: 100 }}>
        <div className="rv h-full rounded-[22px] flex items-center gap-5 px-7" style={{ background: "#FFF6DF", border: `2px solid ${C.gold}`, ...d(1.9) }}>
          <Icon n="alert" size={40} color="#8A6516" />
          <div className="text-[25px] font-bold leading-snug" style={{ color: "#6E4F0E" }}>
            التنسيق الرسمي والوصول إلى بيانات الجمعيات يتطلبان موافقة. ولا يُقدَّم المركز الوطني لتنمية القطاع غير الربحي بوصفه شريكًا مؤكدًا حتى الآن.
          </div>
        </div>
      </Abs>
    </Slide>
  );
}

/* ───────────────────────── SLIDE 14 · AWARENESS ───────────────────────── */
function Ring({ pct, size = 250, color, sw = 26 }: { pct: number; size?: number; color: string; sw?: number }) {
  const r = (size - sw) / 2, circ = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: "rotate(90deg) scaleX(-1)" }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,.14)" strokeWidth={sw} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeDasharray={circ}
        className="ring" style={{ "--len": circ, "--to": circ * (1 - pct / 100), "--d": "0.6s" } as CSSProperties} />
    </svg>
  );
}

export function S14() {
  const goals: [string, string][] = [
    ["التعريف الوطني بالمنصة", "megaphone"],
    ["الترويج لقنوات التبرع المرخصة", "shield"],
    ["تشجيع مشاركة الأسر", "users"],
    ["إشراك الشركات والمنظمات", "building"],
    ["رفع معدل تبني المنصة", "trend"],
    ["دعم مستهدف حجم الطلبات", "target"],
  ];
  return (
    <Slide n={14} dark>
      <Img src={IMG.community} className="absolute" style={{ left: 0, top: 0, width: 820, height: 1080, opacity: 0.28 }} pos="40% 50%" />
      <div className="absolute" style={{ left: 0, top: 0, width: 900, height: 1080, background: "linear-gradient(90deg,rgba(5,46,36,.2),#075E47 100%)" }} />
      <Abs style={{ right: 80, top: 44, width: 1500 }}>
        <Kicker dark>التسويق والتوعية العامة</Kicker>
        <H size={62} dark className="mt-2">إطلاق التطبيق وحده لا يكفي لتحقيق الأثر</H>
        <p className="rv text-[28px] mt-2 font-semibold" style={{ color: "#CFE9DC", ...d(0.3) }}>
          التطوير التقني يتيح الخدمة، أمّا التسويق فيصنع الوعي ويحفّز الاستخدام.
        </p>
      </Abs>

      {/* 71% */}
      <Abs style={{ right: 80, top: 285, width: 560, height: 360 }}>
        <div className="rv h-full rounded-[34px] p-6 flex items-center gap-5" style={{ background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.2)", ...d(0.4) }}>
          <div className="relative shrink-0" style={{ width: 250, height: 250 }}>
            <Ring pct={71} color={C.green} />
            <div className="absolute inset-0 flex items-center justify-center font-black text-[78px]" style={{ color: "#fff" }}>71%</div>
          </div>
          <div>
            <div className="text-[25px] font-bold leading-snug">أفادوا بعدم معرفة مواقع مراكز الجمع وإعادة التدوير</div>
            <div className="mt-3"><Tag kind="verify" dark /></div>
          </div>
        </div>
      </Abs>
      {/* 45% */}
      <Abs style={{ right: 660, top: 285, width: 560, height: 360 }}>
        <div className="rv h-full rounded-[34px] p-6 flex items-center gap-5" style={{ background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.2)", ...d(0.6) }}>
          <div className="relative shrink-0" style={{ width: 250, height: 250 }}>
            <Ring pct={45} color={C.gold} />
            <div className="absolute inset-0 flex items-center justify-center font-black text-[78px]" style={{ color: "#fff" }}>45%</div>
          </div>
          <div>
            <div className="text-[25px] font-bold leading-snug">أفادوا بالاحتفاظ بأجهزة غير مستخدمة داخل المنازل</div>
            <div className="text-[20px] mt-2 leading-snug" style={{ color: "#F3D58D" }}>تخص الأجهزة فقط، ولا تُعمَّم على بقية الفئات.</div>
            <div className="mt-2"><Tag kind="verify" dark /></div>
          </div>
        </div>
      </Abs>
      {/* 500,000 */}
      <Abs style={{ right: 1240, top: 285, width: 600, height: 360 }}>
        <div className="rv-pop h-full rounded-[34px] g-gold p-8 flex flex-col justify-between shadow-dark relative overflow-hidden" style={d(0.8)}>
          <svg className="absolute" style={{ left: -60, top: -60 }} width="300" height="300"><circle cx="150" cy="150" r="120" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="2" /><circle cx="150" cy="150" r="80" fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth="2" /></svg>
          <div className="relative flex items-center gap-3 text-[27px] font-bold"><Icon n="megaphone" size={40} color="#fff" /> ميزانية التسويق والتوعية</div>
          <div className="relative">
            <div className="font-black leading-none text-white" style={{ fontSize: 116 }}>500,000</div>
            <div className="text-[40px] font-black text-white">ريال سعودي</div>
            <div className="text-[23px] font-semibold mt-1" style={{ color: "#FFF3D3" }}>حملة السنة الأولى · 67.1% من تمويل السنة</div>
          </div>
        </div>
      </Abs>

      {/* journey awareness → action */}
      <Abs style={{ right: 80, top: 680, width: 1760 }}>
        <div className="rv-fade flex items-center gap-3 text-[27px] font-extrabold mb-3" style={{ color: C.gold, ...d(1.1) }}>
          <Icon n="route" size={34} color={C.gold} /> أهداف الحملة في السنة الأولى: من الوعي إلى الفعل
        </div>
        <div className="flex gap-4 items-stretch">
          <div className="grid grid-cols-3 gap-3 flex-1">
            {goals.map(([t, ic], i) => (
              <div key={i} className="rv flex items-center gap-3 rounded-[20px] px-4" style={{ height: 92, background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.18)", ...d(1.2 + i * 0.1) }}>
                <IconBadge n={ic} size={52} bg="rgba(149,193,31,.22)" color={C.green} />
                <div className="text-[22px] font-bold leading-tight">{t}</div>
              </div>
            ))}
          </div>
          <div className="flex items-center"><svg width="70" height="60"><path d="M62 30 H10 M24 14 L8 30 L24 46" stroke={C.gold} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" className="flow" /></svg></div>
          <div className="rv-pop rounded-[28px] flex flex-col items-center justify-center text-center px-6" style={{ width: 400, background: "linear-gradient(135deg,#fff,#E7F5ED)", color: C.navy, boxShadow: `0 0 0 5px ${C.gold}`, ...d(2) }}>
            <div className="text-[22px] font-bold" style={{ color: C.emerald }}>مستهدف تخطيطي</div>
            <div className="font-black leading-none" style={{ fontSize: 86, color: C.emerald }}>200</div>
            <div className="text-[27px] font-black">طلب شهريًا</div>
          </div>
        </div>
      </Abs>

      <Abs style={{ right: 80, top: 960, width: 1760 }}>
        <div className="rv-fade text-[20px] flex items-center gap-3" style={{ color: "rgba(255,255,255,.75)", ...d(2.3) }}>
          <Icon n="alert" size={24} color={C.gold} />
          إحصاءات 71% و45% مأخوذة من العرض البحثي المرجعي وتتطلب التحقق من الدراسة الأصلية قبل الاعتماد عليها. وعدد الطلبات المستهدف ليس إنجازًا فعليًا.
        </div>
      </Abs>
    </Slide>
  );
}
