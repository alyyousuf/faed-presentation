import type { CSSProperties } from "react";
import { Abs, C, H, Icon, IconBadge, IMG, Img, Kicker, Slide, d } from "../ui";

/* ───────────────────────── SLIDE 09 · RESPONSIBILITIES ───────────────────────── */
export function S09() {
  const does = ["تشغيل الدليل الرقمي للجمعيات", "عرض معلومات الترخيص", "مطابقة المستخدمين مع الجمعيات", "تيسير طلبات الاستلام", "تتبّع الطلبات المكتملة وتوثيقها"];
  const doesnt: [string, string][] = [
    ["الجمع الفعلي", "hand"], ["النقل", "truck"], ["التخزين", "warehouse"], ["بيع المواد المتبرع بها", "tag"],
    ["إعادة التدوير", "recycle"], ["التوزيع على المستفيدين", "users"], ["إصدار التراخيص", "file"],
  ];
  const adv: [string, string][] = [
    ["بلا مستودعات مملوكة", "warehouse"], ["بلا أسطول نقل مملوك", "truck"], ["تعرّض لوجستي مباشر أقل", "scale"],
    ["قابلية للتوسع الجغرافي", "globe"], ["تمويل موجّه للتقنية والتشغيل والتوعية", "target"],
  ];
  return (
    <Slide n={9} bg="#fff">
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,#fff,#F2F8F4)" }} />
      <Abs style={{ right: 80, top: 44, width: 1760 }}>
        <Kicker>الأدوار والنموذج الخفيف الأصول</Kicker>
        <H size={54} className="mt-2">فائض يربط الأطراف.. ولا يحل محل الجمعيات</H>
      </Abs>

      {/* does */}
      <Abs style={{ right: 80, top: 195, width: 720, height: 480 }}>
        <div className="rv-r h-full rounded-[36px] g-emerald text-white p-8 shadow-float relative overflow-hidden" style={d(0.2)}>
          <div className="absolute rounded-full" style={{ right: -120, top: -120, width: 320, height: 320, background: "radial-gradient(circle,rgba(149,193,31,.35),transparent 70%)" }} />
          <div className="relative flex items-center gap-4">
            <IconBadge n="check" size={62} bg={C.green} color={C.navy} />
            <div className="text-[38px] font-black">ما يقوم به فائض</div>
          </div>
          <div className="relative mt-4 flex flex-col gap-2">
            {does.map((t, i) => (
              <div key={i} className="rv flex items-center gap-4 rounded-[16px] px-5 text-[27px] font-bold" style={{ height: 58, background: "rgba(255,255,255,.12)", ...d(0.5 + i * 0.12) }}>
                <Icon n="check" size={28} color={C.green} sw={3} /> {t}
              </div>
            ))}
          </div>
        </div>
      </Abs>

      {/* center platform */}
      <Abs style={{ right: 800, top: 195, width: 320, height: 480 }}>
        <svg className="absolute inset-0" width="320" height="480" viewBox="0 0 320 480">
          <line x1="0" y1="240" x2="320" y2="240" stroke={C.gold} strokeWidth="3" className="flow" />
          <circle cx="160" cy="240" r="140" fill="none" stroke={C.gold} strokeOpacity=".4" strokeDasharray="4 10" style={{ transformOrigin: "160px 240px", animation: "spinSlow 30s linear infinite" }} />
        </svg>
        <div className="rv-pop absolute flex flex-col items-center justify-center rounded-full g-navy-em shadow-float" style={{ left: 50, top: 130, width: 220, height: 220, border: `5px solid ${C.gold}`, ...d(0.6) }}>
          <Icon n="mobileapp" size={72} color="#fff" sw={1.5} />
          <div className="text-gold-grad font-black text-[44px] leading-none mt-1">فائض</div>
          <div className="text-white text-[19px] font-semibold">منصة رقمية فقط</div>
        </div>
      </Abs>

      {/* does not */}
      <Abs style={{ left: 80, top: 195, width: 720, height: 480 }}>
        <div className="rv h-full rounded-[36px] p-8 relative overflow-hidden" style={{ background: "linear-gradient(160deg,#EEF1F0,#DCE3E1)", border: "3px dashed #9FB0AA", ...d(0.4) }}>
          <div className="flex items-center gap-4">
            <IconBadge n="x" size={62} bg="#B0472A" color="#fff" />
            <div className="text-[38px] font-black" style={{ color: "#3b4a46" }}>ما لا يقوم به فائض</div>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {doesnt.map(([t, ic], i) => (
              <div key={i} className="rv flex items-center gap-3 rounded-[16px] bg-white/80 px-4" style={{ height: 76, ...d(0.7 + i * 0.1) }}>
                <Icon n={ic} size={32} color="#8A6A60" />
                <span className="text-[24px] font-bold leading-tight" style={{ color: "#44524E" }}>{t}</span>
              </div>
            ))}
            <div className="flex items-center justify-center rounded-[16px] text-[21px] font-bold text-center px-3" style={{ height: 76, background: "#F6EACB", color: "#8A6516" }}>تبقى مسؤولية جهات مخوّلة</div>
          </div>
        </div>
      </Abs>

      {/* advantages */}
      <Abs style={{ right: 80, top: 700, width: 1760 }}>
        <div className="rv-fade text-[28px] font-extrabold mb-3 flex items-center gap-3" style={{ color: C.navy, ...d(1.2) }}>
          <Icon n="trend" size={32} color={C.gold} /> مزايا الاستثمار في النموذج الخفيف الأصول
        </div>
        <div className="flex gap-4">
          {adv.map(([t, ic], i) => (
            <div key={i} className="rv flex-1 rounded-[24px] bg-white shadow-float px-5 py-4 flex items-center gap-4" style={{ minHeight: 120, borderTop: `5px solid ${i % 2 ? C.gold : C.green}`, ...d(1.3 + i * 0.12) }}>
              <IconBadge n={ic} size={56} bg={C.mint} />
              <div className="text-[23px] font-bold leading-snug" style={{ color: C.navy }}>{t}</div>
            </div>
          ))}
        </div>
      </Abs>
      <Abs style={{ right: 80, top: 922, width: 1760, height: 74 }}>
        <div className="rv h-full rounded-[20px] flex items-center gap-4 px-7" style={{ background: "#FFF6DF", border: `2px solid ${C.gold}`, ...d(2) }}>
          <Icon n="alert" size={34} color="#8A6516" />
          <div className="text-[26px] font-bold" style={{ color: "#6E4F0E" }}>النموذج الخفيف الأصول لا يعني خلوّه من المخاطر.</div>
        </div>
      </Abs>
    </Slide>
  );
}

/* ───────────────────────── SLIDE 10 · STAKEHOLDERS ───────────────────────── */
export function S10() {
  const node = (key: string, title: string, text: string, icon: string, style: CSSProperties, delay: number, hi = false) => (
    <Abs key={key} style={{ ...style, width: 500, height: 170 }}>
      <div className="rv-pop h-full rounded-[30px] flex items-center gap-5 px-6 shadow-float" style={{ background: hi ? `linear-gradient(135deg,${C.gold},#B88B34)` : "#fff", color: hi ? "#fff" : C.navy, ...d(delay) }}>
        <IconBadge n={icon} size={80} bg={hi ? "rgba(255,255,255,.25)" : C.mint} color={hi ? "#fff" : C.emerald} />
        <div>
          <div className="text-[32px] font-black">{title}</div>
          <div className="text-[23px] font-semibold leading-snug mt-1" style={{ color: hi ? "#fff" : "#4a5a55" }}>{text}</div>
        </div>
      </div>
    </Abs>
  );
  const hub = { x: 960, y: 470 };
  const targets = [[1340, 335], [1340, 605], [580, 335], [580, 605], [960, 800]];
  return (
    <Slide n={10} bg="#F4F8F5">
      <div className="absolute inset-0" style={{ background: `radial-gradient(800px 600px at 50% 48%,${C.mint},#fff 75%)` }} />
      <Abs style={{ right: 80, top: 44, width: 1760 }}>
        <Kicker>منظومة أصحاب المصلحة</Kicker>
        <H size={54} className="mt-2">منصة تخدم أطرافًا متعددة وتحقق قيمة مشتركة</H>
      </Abs>
      <svg className="absolute inset-0" width="1920" height="1080">
        {targets.map(([x, y], i) => (
          <g key={i}>
            <path d={`M ${hub.x} ${hub.y} Q ${(hub.x + x) / 2} ${hub.y + (y < hub.y ? -60 : 60)} ${x} ${y}`} fill="none" stroke={C.emerald} strokeOpacity=".5" strokeWidth="3" className="draw" style={{ "--len": 600, "--d": `${0.5 + i * 0.15}s` } as CSSProperties} />
            <circle cx={x} cy={y} r="9" fill={C.gold} />
          </g>
        ))}
      </svg>
      <Abs style={{ left: hub.x - 150, top: hub.y - 150 }}>
        <div className="rv-pop float rounded-full g-emerald flex flex-col items-center justify-center shadow-float" style={{ width: 300, height: 300, border: `7px solid ${C.gold}`, ...d(0.2) }}>
          <Icon n="link" size={64} color={C.gold} />
          <div className="text-gold-grad font-black text-[88px] leading-none">فائض</div>
          <div className="text-white text-[22px] font-semibold">قيمة مشتركة</div>
        </div>
      </Abs>
      {node("i", "الأفراد", "وصول سهل إلى الجهات المستقبلة المناسبة", "user", { right: 80, top: 250 }, 0.7)}
      {node("c", "الشركات", "قنوات منظمة لتوجيه الفائض", "building", { right: 80, top: 520 }, 0.9)}
      {node("a", "الجمعيات المرخصة", "فرص أكبر لاستلام التبرعات", "shield", { left: 80, top: 250 }, 1.1, true)}
      {node("p", "الشركاء الداعمون", "فرص أثر اجتماعي قابل للقياس", "award", { left: 80, top: 520 }, 1.3)}
      {node("s", "المجتمع", "تحسين استثمار الموارد وتقليل محتمل للهدر", "leaf", { left: 710, top: 715 }, 1.5)}
      <Abs style={{ right: 80, top: 915, width: 1760, height: 86 }}>
        <div className="rv h-full rounded-[24px] g-navy-em flex items-center justify-center px-8 text-center text-white text-[27px] font-bold leading-snug" style={d(1.8)}>
          قيمة فائض لا تقتصر على تسهيل التبرع، بل تمتد إلى تمكين الجمعيات وتعظيم الاستفادة من الموارد.
        </div>
      </Abs>
    </Slide>
  );
}

/* ───────────────────────── SLIDE 11 · COMPARISON ───────────────────────── */
export function S11() {
  const alts: [string, string, string][] = [
    ["المنصات الوطنية", "مثل إحسان وتبرع", "globe"],
    ["الجمعيات والمبادرات المتخصصة", "خدمة مجال أو فئة محددة", "heart"],
    ["مواقع الجمعيات الفردية", "بوابة كل جمعية على حدة", "building"],
    ["البحث التقليدي والخرائط", "اكتشاف عام للمواقع", "search"],
  ];
  const rows = [
    ["اكتشاف موحّد للجمعيات", "search"],
    ["فئات متعددة من المواد العينية", "layers"],
    ["مطابقة جغرافية", "pin"],
    ["معلومات الترخيص", "shield"],
    ["تيسير طلبات الاستلام", "hand"],
    ["توثيق الاستلام", "clipboard"],
  ];
  const colW = 235, labW = 520, faedW = 330;
  return (
    <Slide n={11} bg="#fff">
      <Abs style={{ right: 80, top: 44, width: 1760 }}>
        <Kicker>مقارنة وظيفية أولية</Kicker>
        <H size={52} className="mt-2">فائض لا يكرر الخدمات القائمة.. بل يعالج فجوة الوصول إليها</H>
      </Abs>
      <div className="absolute flex" style={{ right: 80, top: 215, width: 1760, direction: "rtl" }}>
        {/* labels */}
        <div style={{ width: labW }}>
          <div style={{ height: 180 }} className="flex items-end pb-4 pr-2 text-[24px] font-bold" >
            <span style={{ color: "#6b7b76" }}>القدرات الوظيفية</span>
          </div>
          {rows.map(([t, ic], i) => (
            <div key={i} className="rv-r flex items-center gap-4 px-4" style={{ height: 78, borderTop: "1px solid #E2EAE5", ...d(0.3 + i * 0.1) }}>
              <IconBadge n={ic} size={46} bg={C.mint} />
              <span className="text-[26px] font-bold" style={{ color: C.navy }}>{t}</span>
            </div>
          ))}
        </div>
        {/* alternatives */}
        {alts.map(([t, s, ic], j) => (
          <div key={j} style={{ width: colW }}>
            <div className="rv flex flex-col items-center justify-end text-center pb-3 px-2" style={{ height: 180, ...d(0.3 + j * 0.1) }}>
              <Icon n={ic} size={44} color={C.navy} />
              <div className="text-[23px] font-extrabold leading-tight mt-2" style={{ color: C.navy }}>{t}</div>
              <div className="text-[18px] mt-1" style={{ color: "#6b7b76" }}>{s}</div>
            </div>
            {rows.map((_, i) => (
              <div key={i} className="flex items-center justify-center" style={{ height: 78, borderTop: "1px solid #E2EAE5", background: j % 2 ? "#FAFCFB" : "#fff" }}>
                <div className="rv-fade w-11 h-11 rounded-full" style={{ border: "3px dashed #B7C4BE", ...d(0.8 + i * 0.05 + j * 0.05) }} />
              </div>
            ))}
          </div>
        ))}
        {/* FAED */}
        <div className="relative" style={{ width: faedW }}>
          <div className="rv absolute rounded-[34px] g-emerald shadow-float" style={{ right: 0, left: 0, top: -24, bottom: -24, ...d(0.5) }} />
          <div className="rv relative flex flex-col items-center justify-end text-center pb-3" style={{ height: 180, ...d(0.6) }}>
            <div className="text-gold-grad font-black text-[64px] leading-none">فائض</div>
            <div className="text-[20px] font-bold px-4 py-1 rounded-full mt-2" style={{ background: C.gold, color: "#fff" }}>القدرات المقترحة</div>
          </div>
          {rows.map((_, i) => (
            <div key={i} className="relative flex items-center justify-center" style={{ height: 78, borderTop: "1px solid rgba(255,255,255,.2)" }}>
              <div className="rv-pop w-12 h-12 rounded-full flex items-center justify-center" style={{ background: C.green, ...d(1.0 + i * 0.12) }}>
                <Icon n="check" size={30} color={C.navy} sw={3.4} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <Abs style={{ right: 80, top: 905, width: 1760, height: 92 }}>
        <div className="rv h-full rounded-[22px] flex items-center gap-6 px-8" style={{ background: "#F4F8F5", border: "1.5px solid #CFE0D6", ...d(1.8) }}>
          <div className="flex items-center gap-3 text-[22px] font-bold shrink-0" style={{ color: C.navy }}>
            <div className="w-9 h-9 rounded-full" style={{ border: "3px dashed #B7C4BE" }} /> لم تُجرَ مقارنة موثّقة بعد
            <div className="w-9 h-9 rounded-full flex items-center justify-center mr-4" style={{ background: C.green }}><Icon n="check" size={22} color={C.navy} sw={3.4} /></div> قدرة مقترحة في فائض
          </div>
          <div className="text-[21px] leading-snug flex-1 pr-6" style={{ borderRight: "1px solid #CFE0D6", color: "#4a5a55" }}>
            مقارنة وظيفية أولية تُستكمل بالتحقق من خدمات كل جهة؛ ولا يُستنتج منها غياب هذه الخصائص لدى البدائل، ولا ادّعاء للتفرد.
          </div>
        </div>
      </Abs>
    </Slide>
  );
}

/* ───────────────────────── SLIDE 12 · MODEL ───────────────────────── */
export function S12() {
  const pillars: [string, string, string, string][] = [
    ["التبني المؤسسي", "جهة متبنية تحتضن المنصة وتدعم اعتمادها", "bank", "1"],
    ["التمويل التأسيسي", "تغطية تكاليف التأسيس والسنة الأولى", "coins", "2"],
    ["الاستدامة التشغيلية", "تمويل التشغيل والصيانة في السنتين التاليتين", "gear", "3"],
    ["الرعاية والتوعية", "شركاء وراعون إعلاميون يدعمون حملات التوعية", "megaphone", "4"],
    ["قياس الأثر وإعداد التقارير", "تقارير أثر تُبنى على نتائج موثقة", "chart", "5"],
  ];
  const not = ["اشتراكات", "عمولات على التبرعات", "إيرادات من المواد المتبرع بها", "دخل تدوير للمنصة"];
  const pw = 336, gap = 20, baseY = 800;
  return (
    <Slide n={12} dark>
      <svg className="absolute inset-0" width="1920" height="1080">
        <circle cx="1700" cy="120" r="360" fill="none" stroke={C.gold} strokeOpacity=".18" strokeWidth="2" />
        <circle cx="1700" cy="120" r="290" fill="none" stroke={C.green} strokeOpacity=".15" strokeWidth="1.5" strokeDasharray="4 10" />
      </svg>
      <Abs style={{ right: 80, top: 44, width: 1500 }}>
        <Kicker dark>الأعمال والاستدامة</Kicker>
        <H size={54} dark className="mt-2">استثمار اجتماعي في بنية رقمية قابلة للتوسع</H>
        <p className="rv text-[27px] mt-1 font-semibold" style={{ color: "#CFE9DC", ...d(0.3) }}>يُقترح «فائض» بوصفه بنية رقمية ذات أثر اجتماعي؛ قيمتها اجتماعية واقتصادية في المقام الأول.</p>
      </Abs>

      {pillars.map(([t, s, ic, n], i) => {
        const h = 330 + i * 52;
        const x = 80 + i * 0 + (pw + gap) * i;
        return (
          <Abs key={i} style={{ right: x, top: baseY - h, width: pw, height: h }}>
            <div className="rv-growY h-full" style={d(0.4 + i * 0.2)}>
              <div className="h-full rounded-t-[40px] relative p-6 flex flex-col" style={{ background: "linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,.05))", border: "1.5px solid rgba(213,168,79,.5)", borderBottom: "none" }}>
                <div className="flex items-center justify-between">
                  <div className="rounded-full g-gold flex items-center justify-center shadow-float" style={{ width: 84, height: 84 }}>
                    <Icon n={ic} size={44} color="#fff" />
                  </div>
                  <div className="font-black text-[80px] leading-none" style={{ color: "rgba(255,255,255,.18)" }}>{n}</div>
                </div>
                <div className="text-[32px] font-black mt-5 leading-tight">{t}</div>
                <div className="text-[23px] mt-3 leading-snug" style={{ color: "#CFE9DC" }}>{s}</div>
              </div>
            </div>
          </Abs>
        );
      })}
      

      <Abs style={{ right: 80, top: baseY, width: 1760, height: 68 }}>
        <div className="rv rounded-b-[24px] g-gold flex items-center justify-center gap-4 text-[30px] font-black text-white" style={{ height: 68, ...d(1.5) }}>
          <Icon n="layers" size={36} color="#fff" /> فائض: بنية رقمية ذات أثر اجتماعي
        </div>
      </Abs>

      <Abs style={{ right: 80, top: 902, width: 1760, height: 92 }}>
        <div className="rv h-full rounded-[22px] flex items-center gap-5 px-7" style={{ background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.25)", ...d(1.8) }}>
          <div className="text-[25px] font-extrabold shrink-0" style={{ color: C.gold }}>لا يفترض النموذج:</div>
          {not.map((t, i) => (
            <div key={i} className="flex items-center gap-2 rounded-full px-5 py-2 text-[23px] font-bold" style={{ background: "rgba(0,0,0,.25)" }}>
              <Icon n="x" size={22} color="#F08A6E" sw={3} /> {t}
            </div>
          ))}
        </div>
      </Abs>
      {/* decorative image chip (kept subtle) */}
      <Abs style={{ left: 80, top: 56, width: 220, height: 130 }}>
        <Img src={IMG.facility} className="rv-fade w-full h-full rounded-[24px] shadow-dark" style={{ border: `3px solid ${C.gold}`, ...d(0.5) }} />
      </Abs>
    </Slide>
  );
}
