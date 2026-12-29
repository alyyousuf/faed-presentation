import type { CSSProperties } from "react";
import { Abs, C, H, Icon, IconBadge, IMG, Img, Kicker, Slide, Tag, d } from "../ui";

const fmt = (n: number) => n.toLocaleString("en-US");

/* ───────────────────────── SLIDE 15 · FINANCIAL & SOCIAL RETURN ───────────────────────── */
export function S15() {
  const alloc = [
    { k: "تطوير التقنية", v: 155000, c: C.emerald },
    { k: "التشغيل والصيانة", v: 90000, c: C.navy },
    { k: "التسويق والتوعية", v: 500000, c: C.gold },
  ];
  const total = alloc.reduce((s, a) => s + a.v, 0); // 745,000
  const R = 92, circ = 2 * Math.PI * R;
  let acc = 0;
  const years = [
    { y: "السنة الأولى", v: 745000, c: C.emerald },
    { y: "السنة الثانية", v: 105000, c: C.navy },
    { y: "السنة الثالثة", v: 120000, c: C.gold },
  ];
  const maxBar = 128;
  const paths: [string, string, string][] = [
    ["القيمة العينية المستلمة", "قيمة المواد الصالحة التي استلمتها الجمعيات فعليًا", "box"],
    ["الوفورات الاقتصادية للجمعيات", "مشتريات كانت ستُنفق لولا حلول المواد المستلمة محلها", "coins"],
    ["العوائد النظامية من التدوير", "إيراد محتمل للجمعيات المخوّلة بترتيبات نظامية", "recycle"],
  ];
  const values: [string, string][] = [
    ["قيمة المواد المستلمة المؤكدة", "box"], ["نفقات شراء متجنَّبة محتملة", "coins"], ["إيراد تدوير مؤهل", "recycle"],
    ["عدد المستفيدين الذين وُصل إليهم", "users"], ["كميات حُوّلت عن التخلص", "trash"], ["تحسّن الوصول إلى الجمعيات المرخصة", "shield"],
  ];
  const method: [string, string, string][] = [
    ["1", "قيمة المواد المستلمة", "الكمية المؤكدة × معيار تقييم موثّق ومناسب"],
    ["2", "تكلفة الشراء المتجنَّبة", "فقط مشتريات موثقة حلّت محلها مواد مستلمة صالحة"],
    ["3", "عوائد التدوير", "صافي الإيراد الموثق لدى الجمعيات المؤهلة من ترتيبات مرخّصة"],
    ["4", "العائد الاجتماعي", "منافع ونتائج موثقة منسوبة لنشاط المنصة"],
  ];
  const flow: [string, string][] = [
    ["الاستثمار", "coins"], ["تشغيل المنصة", "gear"], ["تسهيل وصول الفائض", "route"], ["استلام فعلي موثق", "clipboard"], ["قيمة اقتصادية واجتماعية", "leaf"],
  ];
  const rules = [
    "لا ازدواج في الاحتساب",
    "لا جمع تلقائي بين قيمة المواد وتكلفة الشراء المتجنَّبة إن كانا المنفعة نفسها",
    "طلبات التبرع المقدّمة لا تُعدّ تبرعات",
    "لا احتساب للكميات غير المؤكدة",
    "وفورات الهدر الوطنية لا تُنسب إلى المنصة",
    "خصم تكاليف المعالجة ذات الصلة",
    "التمييز بين القيمة الإجمالية وصافي المنفعة",
    "فصل منافع الجمعيات عن إيرادات المنصة",
    "إسناد المنافع بصورة متحفظة",
  ];
  const card = "rounded-[28px] bg-white shadow-float relative";
  const head = (t: string, ic: string, tag?: string) => (
    <div className="flex items-center gap-3 mb-2">
      <Icon n={ic} size={30} color={C.emerald} />
      <div className="text-[24px] font-black whitespace-nowrap" style={{ color: C.navy }}>{t}</div>
      {tag && <span className="mr-auto text-[17px] font-bold rounded-full px-3 py-0.5" style={{ background: "#F6EACB", color: "#8A6516" }}>{tag}</span>}
    </div>
  );
  return (
    <Slide n={15} bg="#EEF4F0" footer={false}>
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,#F8FAF8,#E3EFE8)" }} />
      <Abs style={{ right: 60, top: 10, width: 1500 }}>
        <div className="flex items-center gap-4">
          <Kicker>الجدوى المالية والعائد الاجتماعي</Kicker>
        </div>
        <H size={40} className="mt-0">الاستثمار المطلوب والعائد المتوقع من منصة فائض</H>
      </Abs>
      <Abs style={{ left: 60, top: 34 }}>
        <div className="rv-fade text-[20px] font-bold flex items-center gap-2" style={{ color: C.emerald, ...d(0.3) }}>
          <span className="text-[26px] font-black">فائض</span> · <span dir="ltr">15 / 17</span>
        </div>
      </Abs>

      {/* ROW 1 — A: donut */}
      <Abs style={{ right: 60, top: 105, width: 560, height: 340 }}>
        <div className={card + " rv p-5 h-full"} style={d(0.2)}>
          {head("توزيع تمويل السنة الأولى", "coins")}
          <div className="flex items-center gap-4">
            <div className="relative shrink-0" style={{ width: 230, height: 230 }}>
              <svg width="230" height="230" viewBox="0 0 230 230" style={{ transform: "rotate(-90deg) scaleY(-1)" }}>
                <circle cx="115" cy="115" r={R} fill="none" stroke="#EEF2F0" strokeWidth="30" />
                {alloc.map((a, i) => {
                  const len = (a.v / total) * circ;
                  const off = -acc * circ;
                  acc += a.v / total;
                  return (
                    <circle key={i} cx="115" cy="115" r={R} fill="none" stroke={a.c} strokeWidth="30" strokeDasharray={`${len} ${circ - len}`} strokeDashoffset={off}
                      className="rv-fade" style={d(0.6 + i * 0.25)} />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <div className="text-[18px] font-bold" style={{ color: "#6b7b76" }}>الإجمالي</div>
                <div className="font-black text-[33px] leading-none" style={{ color: C.navy }}>{fmt(total)}</div>
                <div className="text-[18px] font-bold" style={{ color: C.gold }}>ريال</div>
              </div>
            </div>
            <div className="flex-1 flex flex-col gap-3">
              {alloc.map((a, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded mt-2 shrink-0" style={{ background: a.c }} />
                  <div>
                    <div className="text-[20px] font-bold leading-tight" style={{ color: C.navy }}>{a.k}</div>
                    <div className="text-[22px] font-black leading-tight" style={{ color: a.c }}>{fmt(a.v)} <span className="text-[16px] font-bold">ريال · {((a.v / total) * 100).toFixed(1)}%</span></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Abs>

      {/* ROW 1 — A: 3-year bars */}
      <Abs style={{ right: 640, top: 105, width: 540, height: 340 }}>
        <div className={card + " rv p-5 h-full"} style={d(0.4)}>
          {head("الخطة المالية لثلاث سنوات", "calendar", "تقديرية")}
          <div className="flex items-end justify-around" style={{ height: 200, marginTop: 6 }}>
            {years.map((y, i) => (
              <div key={i} className="flex flex-col items-center justify-end" style={{ width: 130 }}>
                <div className="text-[23px] font-black leading-none mb-1" style={{ color: y.c }}>{fmt(y.v)}</div>
                <div className="rv-growY rounded-t-[12px] w-full" style={{ height: Math.max(6, (y.v / 745000) * maxBar), background: y.c, ...d(0.9 + i * 0.2) }} />
                <div className="text-[19px] font-bold mt-1" style={{ color: C.char }}>{y.y}</div>
              </div>
            ))}
          </div>
          <div className="rounded-[16px] g-emerald text-white flex items-center justify-between px-4 text-[21px] font-bold" style={{ height: 46 }}>
            <span>الإجمالي لثلاث سنوات</span><span className="font-black text-[26px]" style={{ color: "#F3D58D" }}>{fmt(years.reduce((s, y) => s + y.v, 0))} ريال</span>
          </div>
        </div>
      </Abs>

      {/* ROW 1 — B: return pathways */}
      <Abs style={{ left: 60, top: 105, width: 680, height: 340 }}>
        <div className="rv rounded-[28px] g-navy-em text-white p-5 h-full shadow-float" style={d(0.6)}>
          <div className="flex items-center gap-3 mb-2">
            <Icon n="trend" size={30} color={C.gold} />
            <div className="text-[24px] font-black whitespace-nowrap">مسارات العائد الاجتماعي والاقتصادي المتوقع</div>
          </div>
          <div className="flex flex-col gap-2">
            {paths.map(([t, s, ic], i) => (
              <div key={i} className="rv-r flex items-center gap-3 rounded-[16px] px-3" style={{ height: 66, background: "rgba(255,255,255,.1)", ...d(1 + i * 0.2) }}>
                <IconBadge n={ic} size={50} bg="rgba(213,168,79,.25)" color={C.gold} />
                <div>
                  <div className="text-[22px] font-extrabold leading-tight" style={{ color: "#F3D58D" }}>{t}</div>
                  <div className="text-[18px] leading-tight" style={{ color: "#DCEFE5" }}>{s}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 mt-2 text-[17px] font-bold rounded-[12px] px-3 py-1" style={{ background: "rgba(213,168,79,.2)" }}>
            <Icon n="alert" size={22} color={C.gold} /> عوائد التدوير تعود للجمعيات المؤهلة، لا للمنصة تلقائيًا.
          </div>
        </div>
      </Abs>

      {/* ROW 2 — C: investment vs value */}
      <Abs style={{ right: 60, top: 460, width: 1050, height: 275 }}>
        <div className={card + " rv h-full overflow-hidden flex"} style={d(0.8)}>
          <div className="g-navy-em text-white p-5 flex flex-col justify-center" style={{ width: 340 }}>
            <div className="flex items-center gap-2 text-[24px] font-black mb-2"><Icon n="bank" size={30} color={C.gold} /> الاستثمار</div>
            <div className="text-[18px] font-semibold" style={{ color: "#CFE9DC" }}>تمويل السنة الأولى</div>
            <div className="font-black text-[46px] leading-none text-gold-grad">745,000</div>
            <div className="text-[18px] font-bold mb-3">ريال</div>
            <div className="text-[18px] font-semibold" style={{ color: "#CFE9DC" }}>التمويل التقديري لثلاث سنوات</div>
            <div className="font-black text-[38px] leading-none text-white">970,000</div>
            <div className="text-[18px] font-bold">ريال</div>
          </div>
          <div className="relative" style={{ width: 0 }}>
            <div className="absolute rounded-full g-gold text-white flex items-center justify-center font-black text-[19px] shadow-float" style={{ width: 70, height: 70, left: -35, top: 102, zIndex: 5, border: "4px solid #fff" }}>مقابل</div>
          </div>
          <div className="flex-1 p-4 pr-8">
            <div className="flex items-center gap-2 mb-2">
              <Icon n="leaf" size={30} color={C.emerald} />
              <div className="text-[24px] font-black" style={{ color: C.navy }}>القيمة الاجتماعية والاقتصادية</div>
              <span className="mr-auto text-[17px] font-bold rounded-full px-3 py-0.5" style={{ background: "#E7F5ED", color: C.emerald }}>تُقاس بعد التشغيل</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {values.map(([t, ic], i) => (
                <div key={i} className="rv flex items-center gap-2 rounded-[14px] px-2" style={{ height: 62, background: "#F2F8F4", ...d(1.2 + i * 0.1) }}>
                  <IconBadge n={ic} size={40} bg="#fff" />
                  <span className="text-[19px] font-bold leading-tight" style={{ color: C.navy }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Abs>

      {/* ROW 2 — D: methodology */}
      <Abs style={{ left: 60, top: 460, width: 730, height: 275 }}>
        <div className={card + " rv p-4 h-full"} style={d(1)}>
          {head("منهجية القياس بعد الإطلاق", "scale")}
          <div className="grid grid-cols-2 gap-2">
            {method.map(([n, t, s], i) => (
              <div key={i} className="rv flex gap-2 rounded-[14px] p-2" style={{ background: "#F2F8F4", height: 92, ...d(1.4 + i * 0.12) }}>
                <div className="w-9 h-9 rounded-full g-emerald text-white font-black flex items-center justify-center text-[20px] shrink-0">{n}</div>
                <div>
                  <div className="text-[20px] font-extrabold leading-tight" style={{ color: C.emerald }}>{t}</div>
                  <div className="text-[17px] leading-tight mt-0.5" style={{ color: "#44524E" }}>{s}</div>
                </div>
              </div>
            ))}
          </div>
          
        </div>
      </Abs>

      {/* ROW 3 — E: return framework */}
      <Abs style={{ right: 60, top: 748, width: 1090, height: 300 }}>
        <div className="rv rounded-[28px] g-dark text-white shadow-float p-5 h-full relative overflow-hidden" style={d(1.2)}>
          <div className="flex items-center gap-3 mb-3">
            <Icon n="route" size={30} color={C.gold} />
            <div className="text-[25px] font-black">إطار العائد على الاستثمار الاجتماعي</div>
          </div>
          <div className="flex items-center justify-between">
            {flow.map(([t, ic], i) => (
              <div key={i} className="flex items-center" style={{ flex: i < 4 ? "1 1 0" : "0 0 auto" }}>
                <div className="rv-pop flex flex-col items-center text-center" style={{ width: 150, ...d(1.5 + i * 0.25) }}>
                  <div className="rounded-full flex items-center justify-center" style={{ width: 76, height: 76, background: i === 4 ? `linear-gradient(135deg,${C.gold},#F3D58D)` : "rgba(255,255,255,.14)", border: `2px solid ${C.gold}` }}>
                    <Icon n={ic} size={42} color={i === 4 ? C.navy : "#fff"} />
                  </div>
                  <div className="text-[20px] font-bold leading-tight mt-2">{t}</div>
                </div>
                {i < 4 && (
                  <svg className="flow-line" width="100%" height="20" style={{ flex: 1, minWidth: 20, marginTop: -40 }}>
                    <line x1="100%" y1="10" x2="8" y2="10" stroke={C.gold} strokeWidth="3" className="flow" />
                    <path d="M14 3 L4 10 L14 17" stroke={C.gold} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
            ))}
          </div>
          <div className="rv mt-3 rounded-[18px] flex items-center gap-4 px-4" style={{ height: 80, background: "rgba(255,255,255,.1)", ...d(2.6) }}>
            <div className="text-[19px] leading-snug flex-1 font-semibold">
              <b style={{ color: "#F3D58D" }}>نسبة القيمة الاجتماعية إلى الاستثمار</b> = صافي القيمة الموثقة والمنسوبة ÷ إجمالي الاستثمار.
              <span style={{ color: "#CFE9DC" }}> لا تُعرض إلا عند توافر بيانات موثوقة للطرفين.</span>
            </div>
            <div className="rounded-full px-5 py-2 text-[24px] font-black shrink-0" style={{ background: C.gold, color: "#fff" }}>يُقاس بعد التشغيل</div>
          </div>
        </div>
      </Abs>

      {/* ROW 3 — accounting rules */}
      <Abs style={{ left: 60, top: 748, width: 730, height: 300 }}>
        <div className={card + " rv p-4 h-full"} style={{ borderTop: `6px solid ${C.gold}`, ...d(1.6) }}>
          {head("قواعد المحاسبة والاحتساب", "shield")}
          <div className="flex flex-col gap-[1px]">
            {rules.map((t, i) => (
              <div key={i} className="rv-fade flex items-start gap-2 text-[16px] font-semibold leading-tight" style={{ color: C.char, ...d(2 + i * 0.08) }}>
                <Icon n="check" size={18} color={C.emerald} sw={3} style={{ marginTop: 2, flexShrink: 0 }} /> {t}
              </div>
            ))}
          </div>
        </div>
      </Abs>
    </Slide>
  );
}

/* ───────────────────────── SLIDE 16 · IMPACT & KPIs ───────────────────────── */
export function S16() {
  const targets: [string, string, string][] = [
    ["2,000", "جمعية", "building"],
    ["13", "منطقة", "pin"],
    ["100%", "هدف التحقق من التراخيص", "shield"],
    ["200", "طلب شهريًا", "calendar"],
    ["2,400", "طلب سنويًا", "chart"],
  ];
  const indicators = [
    "الطلبات المكتملة", "معدل الإنجاز", "زمن استجابة الجمعية", "الكميات المستلمة فعليًا", "فئات المواد",
    "التوزيع الجغرافي", "القيمة الموثقة للمواد المستلمة", "تكاليف الشراء المتجنَّبة الموثقة", "عوائد التدوير المؤهلة", "المستفيدون حيث يمكن قياسهم",
  ];
  const Node = ({ x, y, w = 330, h = 120, t, s, ic, hi, dl, grad }: { x: number; y: number; w?: number; h?: number; t: string; s?: string; ic: string; hi?: boolean; dl: number; grad?: string }) => (
    <Abs style={{ right: x, top: y, width: w, height: h }}>
      <div className="rv-pop h-full rounded-[26px] flex items-center gap-4 px-5 shadow-float" style={{ background: grad ?? "#fff", color: hi ? "#fff" : C.navy, ...d(dl) }}>
        <IconBadge n={ic} size={66} bg={hi ? "rgba(255,255,255,.2)" : C.mint} color={hi ? "#fff" : C.emerald} />
        <div>
          <div className={"text-[26px] font-black leading-tight " + (t.length < 20 ? "whitespace-nowrap" : "")}>{t}</div>
          {s && <div className="text-[20px] font-semibold leading-snug mt-1" style={{ color: hi ? "rgba(255,255,255,.9)" : "#4a5a55" }}>{s}</div>}
        </div>
      </div>
    </Abs>
  );
  return (
    <Slide n={16} bg="#fff">
      <div className="absolute inset-0" style={{ background: "linear-gradient(160deg,#fff 40%,#E7F5ED)" }} />
      <Abs style={{ right: 80, top: 38, width: 1760 }}>
        <Kicker>قياس الأثر ومؤشرات الأداء</Kicker>
        <H size={50} className="mt-2">من طلب التبرع إلى قيمة اجتماعية واقتصادية قابلة للقياس</H>
      </Abs>

      {/* flow */}
      <svg className="absolute inset-0" width="1920" height="1080">
        {[
          "M 1590 290 H 1500", // owner → assoc (drawn via x coordinates below)
        ].map((p, i) => <path key={i} d={p} />)}
        {/* owner→assoc */}
        <path d="M 1510 270 H 1430" stroke={C.gold} strokeWidth="4" fill="none" className="draw" style={{ "--len": 100, "--d": "0.6s" } as CSSProperties} />
        {/* assoc → branches */}
        <path d="M 1080 270 C 1000 270 1000 215 920 215" stroke={C.emerald} strokeWidth="4" fill="none" className="draw" style={{ "--len": 300, "--d": "1s" } as CSSProperties} />
        <path d="M 1080 270 C 1000 270 1000 365 920 365" stroke={C.emerald} strokeWidth="4" fill="none" className="draw" style={{ "--len": 300, "--d": "1.1s" } as CSSProperties} />
        {/* branches → outcome */}
        <path d="M 570 215 C 525 215 525 270 480 270" stroke={C.gold} strokeWidth="4" fill="none" className="draw" style={{ "--len": 300, "--d": "1.4s" } as CSSProperties} />
        <path d="M 570 365 C 525 365 525 270 480 270" stroke={C.gold} strokeWidth="4" fill="none" className="draw" style={{ "--len": 300, "--d": "1.5s" } as CSSProperties} />
        {/* documentation band */}
        <path d="M 1740 470 H 120" stroke={C.navy} strokeWidth="3" strokeDasharray="10 12" fill="none" className="flow" opacity=".6" />
        {[1560, 1230, 735, 480, 140].map((x, i) => <path key={i} d={`M ${x} 470 V 420`} stroke={C.navy} strokeOpacity=".4" strokeWidth="3" strokeDasharray="4 6" />)}
      </svg>
      <Node x={80} y={210} w={330} t="صاحب الفائض" s="فرد أو شركة لديها مواد صالحة" ic="user" dl={0.4} />
      <Node x={490} y={210} w={350} t="الجمعية المرخصة" s="تستلم المواد ضمن اختصاصها" ic="shield" dl={0.7} hi grad={`linear-gradient(135deg,${C.emerald},#04382b)`} />
      <Node x={1000} y={155} w={350} h={120} t="الاستفادة المباشرة" s="مواد صالحة تصل إلى المستفيدين" ic="heart" dl={1.2} />
      <Node x={1000} y={305} w={350} h={120} t="استعادة القيمة" s="إعادة استخدام أو تدوير بترتيبات نظامية" ic="recycle" dl={1.3} />
      <Node x={1440} y={210} w={400} t="الأثر الاجتماعي والاقتصادي" s="يُقاس من نتائج موثقة" ic="leaf" dl={1.5} hi grad={`linear-gradient(135deg,${C.gold},#A9822F)`} />
      <Abs style={{ right: 80, top: 440, width: 1760 }}>
        <div className="rv flex items-center gap-3 rounded-full px-6 py-2 w-fit mx-auto text-[22px] font-bold" style={{ background: C.navy, color: "#fff", ...d(2) }}>
          <Icon n="database" size={26} color={C.gold} /> المسار الثالث: التوثيق والتحليل — بيانات الاستلام المؤكدة تدعم تقارير أثر أدق
        </div>
      </Abs>

      {/* targets dashboard */}
      <Abs style={{ right: 80, top: 520, width: 1760 }}>
        <div className="rv-fade flex items-center gap-3 text-[26px] font-extrabold mb-3" style={{ color: C.navy, ...d(2.1) }}>
          <Icon n="target" size={30} color={C.gold} /> أهداف السنة الأولى
          <Tag kind="target" />
        </div>
        <div className="flex gap-4">
          {targets.map(([n, t, ic], i) => (
            <div key={i} className="rv-pop flex-1 rounded-[26px] relative overflow-hidden shadow-float p-5" style={{ height: 170, background: i % 2 ? "linear-gradient(135deg,#142C3E,#075E47)" : "linear-gradient(135deg,#075E47,#04382b)", color: "#fff", ...d(2.2 + i * 0.12) }}>
              <Icon n={ic} size={36} color={C.gold} />
              <div className="font-black text-[62px] leading-none mt-2 text-gold-grad">{n}</div>
              <div className="text-[22px] font-bold">{t}</div>
            </div>
          ))}
        </div>
      </Abs>

      {/* additional indicators */}
      <Abs style={{ right: 80, top: 740, width: 1760 }}>
        <div className="rv-fade flex items-center gap-3 text-[26px] font-extrabold mb-3" style={{ color: C.navy, ...d(2.6) }}>
          <Icon n="chart" size={30} color={C.gold} /> مؤشرات القياس الإضافية
          <Tag kind="expected" label="تُقاس بعد التشغيل" />
        </div>
        <div className="flex flex-wrap gap-3">
          {indicators.map((t, i) => (
            <div key={i} className="rv-fade flex items-center gap-2 rounded-full bg-white shadow-float px-5 text-[21px] font-bold" style={{ height: 52, color: C.navy, border: "1.5px solid #CFE0D6", ...d(2.7 + i * 0.07) }}>
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: i < 6 ? C.green : C.gold }} /> {t}
            </div>
          ))}
        </div>
      </Abs>

      <Abs style={{ right: 80, top: 920, width: 1760, height: 100 }}>
        <div className="rv h-full rounded-[22px] flex items-center gap-8 px-8" style={{ background: "#FFF6DF", border: `2px solid ${C.gold}`, ...d(3.2) }}>
          <Icon n="alert" size={40} color="#8A6516" />
          <div className="flex gap-10 text-[23px] font-bold leading-snug" style={{ color: "#6E4F0E" }}>
            <span>الأهداف ليست إنجازات فعلية.</span>
            <span>حجم الطلبات لا يساوي حجم التبرعات المؤكدة.</span>
            <span>العوائد تُقاس من نتائج موثقة فقط.</span>
          </div>
        </div>
      </Abs>
    </Slide>
  );
}

/* ───────────────────────── SLIDE 17 · FUNDING REQUEST ───────────────────────── */
export function S17() {
  const total = 745000;
  const parts = [
    { k: "التقنية", v: 155000, c: C.green, tc: C.navy },
    { k: "التشغيل", v: 90000, c: "#2D8FB5", tc: "#fff" },
    { k: "التسويق", v: 500000, c: C.gold, tc: "#fff" },
  ];
  const value = [
    "المشاركة في مبادرة اجتماعية بمستوى وطني",
    "دعم الجمعيات غير الربحية المرخصة",
    "تحسين الاستفادة المسؤولة من الموارد",
    "إمكانية خفض الهدر",
    "تقارير أثر قابلة للقياس للمسؤولية الاجتماعية",
    "دعم التحول الرقمي في القطاع غير الربحي",
  ];
  const steps = [
    "اعتماد التبني والتمويل",
    "التنسيق الرسمي مع المركز الوطني",
    "اعتماد آلية إدراج الجمعيات والتحقق منها",
    "إطلاق المنصة والحملة التسويقية",
  ];
  return (
    <Slide n={17} dark footer={false}>
      <Img src={IMG.facility} className="absolute inset-0" style={{ opacity: 0.12 }} />
      <svg className="absolute inset-0" width="1920" height="1080">
        <circle cx="1920" cy="0" r="520" fill="none" stroke={C.gold} strokeOpacity=".22" strokeWidth="2" />
        <circle cx="1920" cy="0" r="440" fill="none" stroke={C.green} strokeOpacity=".18" strokeDasharray="4 12" strokeWidth="2" />
        <circle cx="0" cy="1080" r="420" fill="none" stroke={C.gold} strokeOpacity=".2" strokeWidth="2" />
        <path d="M 80 16 H 1840" stroke={C.gold} strokeOpacity=".5" strokeWidth="2" />
      </svg>

      {/* right: ask */}
      <Abs style={{ right: 80, top: 50, width: 900 }}>
        <Kicker dark>طلب التمويل · فرصة للتبني والاستثمار الاجتماعي</Kicker>
        <div className="rv font-black text-gold-grad leading-none mt-4" style={{ fontSize: 150, ...d(0.2) }}>745,000</div>
        <div className="rv font-black text-white" style={{ fontSize: 58, lineHeight: 1.2, ...d(0.35) }}>ريال لإطلاق منصة فائض</div>
        <div className="rv text-[28px] font-semibold mt-2" style={{ color: "#CFE9DC", ...d(0.5) }}>تمويل السنة الأولى · تقدير تخطيطي</div>

        {/* stacked bar */}
        <div className="mt-6">
          <div className="flex rounded-[18px] overflow-hidden" style={{ height: 74, direction: "rtl" }}>
            {parts.map((p, i) => (
              <div key={i} className="rv-grow flex items-center justify-center font-black text-[24px]" style={{ width: `${(p.v / total) * 100}%`, background: p.c, color: p.tc, ...d(0.8 + i * 0.25) }}>
                {((p.v / total) * 100).toFixed(1)}%
              </div>
            ))}
          </div>
          <div className="flex gap-3 mt-3">
            {parts.map((p, i) => (
              <div key={i} className="rv rounded-[18px] px-4 py-2" style={{ flex: p.v < 200000 ? "0 0 190px" : "1 1 0", background: "rgba(255,255,255,.1)", borderTop: `5px solid ${p.c}`, ...d(1 + i * 0.15) }}>
                <div className="text-[21px] font-bold" style={{ color: "#CFE9DC" }}>{p.k}</div>
                <div className="text-[34px] font-black leading-none text-white">{fmt(p.v)} <span className="text-[19px] font-bold" style={{ color: C.gold }}>ريال</span></div>
              </div>
            ))}
          </div>
        </div>

        {/* sponsor value */}
        <div className="mt-6 rv-fade text-[27px] font-extrabold flex items-center gap-3" style={{ color: C.gold, ...d(1.4) }}>
          <Icon n="award" size={32} color={C.gold} /> قيمة الشراكة للرعاة
        </div>
        <div className="grid grid-cols-2 gap-3 mt-3">
          {value.map((t, i) => (
            <div key={i} className="rv flex items-center gap-3 rounded-[16px] px-4" style={{ height: 78, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.16)", ...d(1.5 + i * 0.1) }}>
              <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ background: C.green }}><Icon n="check" size={20} color={C.navy} sw={3.4} /></div>
              <div className="text-[21px] font-bold leading-snug">{t}</div>
            </div>
          ))}
        </div>
      </Abs>

      {/* left: options */}
      <Abs style={{ left: 80, top: 50, width: 800 }}>
        <div className="rv-r rounded-[34px] p-7 relative overflow-hidden" style={{ background: "linear-gradient(135deg,rgba(213,168,79,.28),rgba(213,168,79,.08))", border: `2px solid ${C.gold}`, ...d(0.5) }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full g-gold flex items-center justify-center font-black text-[34px] text-white">1</div>
              <div>
                <div className="text-[22px] font-bold" style={{ color: C.gold }}>الخيار الأول</div>
                <div className="text-[38px] font-black">التبني الكامل</div>
              </div>
            </div>
            <div className="text-left">
              <div className="font-black text-[64px] leading-none text-gold-grad">745,000</div>
              <div className="text-[22px] font-bold">ريال · جهة متبنية واحدة</div>
            </div>
          </div>
        </div>
        <div className="rv-r rounded-[34px] p-7 mt-5" style={{ background: "rgba(255,255,255,.09)", border: "2px solid rgba(255,255,255,.35)", ...d(0.8) }}>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full flex items-center justify-center font-black text-[34px]" style={{ background: "#fff", color: C.emerald }}>2</div>
            <div>
              <div className="text-[22px] font-bold" style={{ color: C.green }}>الخيار الثاني</div>
              <div className="text-[38px] font-black">الرعاية المشتركة</div>
            </div>
          </div>
          <div className="flex items-stretch gap-3 mt-4">
            <div className="flex-1 rounded-[22px] p-4" style={{ background: "rgba(0,0,0,.22)", borderTop: `5px solid ${C.green}` }}>
              <Icon n="gear" size={34} color={C.green} />
              <div className="text-[22px] font-bold mt-1 leading-tight">شريك التقنية والتشغيل</div>
              <div className="font-black text-[44px] leading-none mt-1">245,000</div>
              <div className="text-[19px] font-bold" style={{ color: C.gold }}>ريال</div>
            </div>
            <div className="flex items-center text-[44px] font-black" style={{ color: C.gold }}>+</div>
            <div className="flex-1 rounded-[22px] p-4" style={{ background: "rgba(0,0,0,.22)", borderTop: `5px solid ${C.gold}` }}>
              <Icon n="megaphone" size={34} color={C.gold} />
              <div className="text-[22px] font-bold mt-1 leading-tight">راعي التسويق والإعلام</div>
              <div className="font-black text-[44px] leading-none mt-1">500,000</div>
              <div className="text-[19px] font-bold" style={{ color: C.gold }}>ريال</div>
            </div>
          </div>
        </div>

        {/* next steps */}
        <div className="rv-fade mt-6 text-[27px] font-extrabold flex items-center gap-3" style={{ color: C.gold, ...d(1.3) }}>
          <Icon n="route" size={32} color={C.gold} /> الخطوات التالية
        </div>
        <div className="mt-3 flex flex-col gap-2 relative">
          <div className="absolute" style={{ right: 26, top: 24, bottom: 24, width: 3, background: "rgba(213,168,79,.5)" }} />
          {steps.map((t, i) => (
            <div key={i} className="rv-r flex items-center gap-4 relative" style={{ height: 64, ...d(1.4 + i * 0.15) }}>
              <div className="w-[54px] h-[54px] rounded-full g-gold text-white font-black text-[26px] flex items-center justify-center shrink-0 z-10" style={{ border: "3px solid #0a4a39" }}>{i + 1}</div>
              <div className="text-[24px] font-bold flex-1 rounded-[14px] px-4 flex items-center" style={{ background: "rgba(255,255,255,.09)", height: 54 }}>{t}</div>
            </div>
          ))}
        </div>
      </Abs>

      {/* closing */}
      <Abs style={{ right: 80, top: 950, width: 1760, height: 100 }}>
        <div className="rv h-full rounded-[26px] flex items-center justify-between px-10" style={{ background: "linear-gradient(90deg,rgba(213,168,79,.95),rgba(185,138,46,.95))", ...d(2.2) }}>
          <div className="text-[34px] font-black text-white leading-snug">فائض.. لأن قيمة العطاء تبدأ بوصوله إلى الجهة الصحيحة.</div>
          <div className="font-black text-[44px] text-white">فائض</div>
        </div>
      </Abs>
    </Slide>
  );
}
