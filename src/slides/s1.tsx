import type React from "react";
import { Abs, C, H, Icon, IconBadge, IMG, Img, Kicker, Slide, Tag, d } from "../ui";

/* ───────────────────────── SLIDE 01 · COVER ───────────────────────── */
export function S01() {
  const nodes = [
    [260, 180], [520, 120], [760, 260], [400, 380], [180, 520], [620, 560], [840, 440], [330, 700], [700, 760],
  ];
  const links = [[0, 1], [1, 2], [0, 3], [3, 2], [3, 4], [3, 5], [5, 6], [2, 6], [4, 7], [5, 8], [7, 8], [6, 8]];
  return (
    <Slide n={1} dark footer={false}>
      <Img src={IMG.cover} className="absolute inset-0" pos="50% 55%" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(270deg, rgba(3,38,29,.98) 0%, rgba(4,48,36,.93) 38%, rgba(5,60,45,.55) 68%, rgba(5,60,45,.15) 100%)",
        }}
      />
      {/* national connection mesh */}
      <svg className="absolute left-0 top-0" width="1000" height="900" viewBox="0 0 1000 900">
        {links.map(([a, b], i) => (
          <line
            key={i}
            x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]}
            stroke={C.gold} strokeOpacity=".55" strokeWidth="1.5"
            className="draw" style={{ "--len": 600, "--d": `${0.8 + i * 0.12}s` } as React.CSSProperties}
          />
        ))}
        {nodes.map(([x, y], i) => (
          <g key={i} className="rv-pop" style={d(0.6 + i * 0.1)}>
            <circle cx={x} cy={y} r="16" fill={C.gold} fillOpacity=".18" />
            <circle cx={x} cy={y} r="6" fill={C.gold} />
          </g>
        ))}
      </svg>
      {/* gold arc */}
      <svg className="absolute" style={{ right: -260, top: -260 }} width="900" height="900" viewBox="0 0 900 900">
        <circle cx="450" cy="450" r="400" fill="none" stroke={C.gold} strokeOpacity=".35" strokeWidth="2" />
        <circle cx="450" cy="450" r="340" fill="none" stroke={C.green} strokeOpacity=".2" strokeWidth="1.5" strokeDasharray="4 10" />
      </svg>

      <Abs style={{ right: 110, top: 70 }}>
        <div className="rv flex items-center gap-4 rounded-full px-7 py-3 backdrop-blur" style={{ background: "rgba(213,168,79,.16)", border: "1px solid rgba(213,168,79,.6)" }}>
          <Icon n="award" size={30} color={C.gold} />
          <span className="text-[26px] font-bold" style={{ color: "#F3D58D" }}>مقترح للتبني والاستثمار الاجتماعي</span>
        </div>
      </Abs>

      <Abs style={{ right: 110, top: 175, width: 1000 }}>
        <div className="rv text-gold-grad font-black" style={{ fontSize: 250, lineHeight: 1.05, ...d(0.15) }}>فائض</div>
        <div className="rv font-black text-white" style={{ fontSize: 74, ...d(0.35) }}>لأن العطاء يستحق الثقة</div>
        <div className="rv-grow h-[4px] w-[220px] mt-5 rounded" style={{ background: `linear-gradient(270deg,${C.gold},${C.green})`, ...d(0.6) }} />
        <p className="rv mt-7 text-[36px] font-semibold leading-[1.5]" style={{ color: "#E7F5ED", maxWidth: 900, ...d(0.55) }}>
          منصة رقمية وطنية لتسهيل الوصول إلى الجمعيات المرخصة بجمع التبرعات العينية
        </p>
        <p className="rv mt-3 text-[30px] font-bold flex items-center gap-3" style={{ color: C.green, ...d(0.7) }}>
          <Icon n="recycle" size={34} color={C.green} />
          تحويل الفائض إلى قيمة اجتماعية واقتصادية
        </p>
      </Abs>

      {/* KPI strip */}
      <Abs style={{ right: 110, bottom: 70, width: 1700 }}>
        <div className="flex gap-6">
          {[
            ["2,000", "جمعية", "مستهدف الإدراج في السنة الأولى", "building"],
            ["13", "منطقة", "التغطية الجغرافية المستهدفة", "pin"],
            ["745,000", "ريال", "التمويل المطلوب للسنة الأولى", "coins"],
          ].map(([n, u, t, ic], i) => (
            <div
              key={i}
              className="rv flex items-center gap-5 rounded-[28px] px-8 py-5 backdrop-blur-md"
              style={{ background: "rgba(255,255,255,.09)", border: "1px solid rgba(255,255,255,.22)", width: 450, ...d(0.9 + i * 0.15) }}
            >
              <IconBadge n={ic} size={72} bg="rgba(213,168,79,.2)" color={C.gold} />
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="font-black text-white text-[56px] leading-none">{n}</span>
                  <span className="font-bold text-[28px]" style={{ color: C.gold }}>{u}</span>
                </div>
                <div className="text-[22px] mt-1" style={{ color: "rgba(255,255,255,.8)" }}>{t}</div>
              </div>
            </div>
          ))}
        </div>
      </Abs>
    </Slide>
  );
}

/* ───────────────────────── SLIDE 02 · NATIONAL WASTE ───────────────────────── */
export function S02() {
  const cards = [
    { img: IMG.textiles, icon: "layers", num: "135.1", unit: "مليون طن", t: "إجمالي المخلفات المتولدة في المملكة خلال 2024", pre: "" },
    { img: IMG.paper, icon: "recycle", num: "18", unit: "%", t: "نسبة إعادة التدوير المُبلَّغ عنها", pre: "" },
    { img: IMG.food, icon: "apple", num: "40", unit: "مليار ريال+", t: "القيمة التقديرية السنوية للهدر الغذائي", pre: "أكثر من" },
    { img: IMG.electronics, icon: "laptop", num: "7.5", unit: "مليار ريال", t: "قيمة اقتصادية تقديرية مفقودة من النفايات الإلكترونية خلال 2025–2030", pre: "" },
  ];
  return (
    <Slide n={2} bg="#F4F8F5">
      <Abs style={{ right: 0, top: 0, width: 640, height: 640 }}>
        <div className="absolute rounded-full" style={{ right: -280, top: -300, width: 640, height: 640, background: "radial-gradient(circle,#E7F5ED,transparent 70%)" }} />
      </Abs>
      <Abs style={{ right: 80, top: 56, width: 1760 }}>
        <Kicker>التحدي الوطني للمخلفات</Kicker>
        <H size={58} className="mt-3">
          موارد بمليارات الريالات.. <span style={{ color: C.emerald }}>وفرص كبيرة لاستعادة قيمتها</span>
        </H>
      </Abs>

      <div className="absolute flex gap-7" style={{ right: 80, top: 270, width: 1760, height: 590 }}>
        {cards.map((c, i) => (
          <div key={i} className="rv relative flex-1 rounded-[34px] overflow-hidden shadow-float bg-white flex flex-col" style={d(0.2 + i * 0.18)}>
            <div className="relative" style={{ height: 230 }}>
              <Img src={c.img} className="absolute inset-0" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,rgba(20,44,62,.05),rgba(7,94,71,.75))" }} />
              <IconBadge n={c.icon} size={68} bg="rgba(255,255,255,.95)" color={C.emerald} className="absolute" style={{ right: 28, bottom: -34 }} />
              <div className="absolute left-6 top-5"><Tag kind="verify" label="يتطلب التحقق" /></div>
            </div>
            <div className="px-8 pt-12 pb-6 flex-1 flex flex-col">
              {c.pre && <div className="text-[22px] font-bold" style={{ color: C.gold }}>{c.pre}</div>}
              <div className="flex items-baseline gap-3" style={{ marginTop: c.pre ? 0 : 20 }}>
                <span className="font-black leading-none" style={{ fontSize: 84, color: i % 2 ? C.navy : C.emerald }}>{c.num}</span>
                <span className="font-extrabold whitespace-nowrap" style={{ color: C.gold, fontSize: c.unit === "%" ? 64 : 28 }}>{c.unit}</span>
              </div>
              <div className="text-[25px] font-semibold mt-3 leading-snug" style={{ color: C.char }}>{c.t}</div>
            </div>
            <div className="rv-grow h-[8px]" style={{ background: i % 2 ? `linear-gradient(270deg,${C.navy},${C.emerald})` : `linear-gradient(270deg,${C.green},${C.emerald})`, ...d(0.9 + i * 0.1) }} />
          </div>
        ))}
      </div>

      <Abs style={{ right: 80, top: 890, width: 1760, height: 96 }}>
        <div className="rv h-full rounded-[24px] flex items-center gap-6 px-8 g-navy-em text-white" style={d(1.1)}>
          <IconBadge n="alert" size={56} bg="rgba(213,168,79,.25)" color={C.gold} />
          <div className="text-[25px] font-semibold leading-snug flex-1">
            <b style={{ color: "#F3D58D" }}>تنبيه منهجي: </b>
            هذه الأرقام تصف التحدي الوطني الأوسع للمخلفات، ولا تمثّل حجم المواد المتاحة للتبرع ولا السوق المستهدف للمنصة.
          </div>
          <div className="text-[20px] w-[390px] pr-6 leading-snug" style={{ borderRight: "1px solid rgba(255,255,255,.3)", color: "rgba(255,255,255,.8)" }}>
            المصدر: العرض البحثي المرجعي للمشروع. لم تُراجَع الأرقام مقابل المصادر الأصلية بعد.
          </div>
        </div>
      </Abs>
    </Slide>
  );
}

/* ───────────────────────── SLIDE 03 · REAL PROBLEM ───────────────────────── */
export function S03() {
  const causes = [
    ["تشتت معلومات الجهات المستقبلة", "layers"],
    ["صعوبة معرفة المواقع والاختصاصات", "pin"],
    ["صعوبة التحقق من صلاحية التراخيص", "file"],
    ["غياب قناة رقمية موحدة", "link"],
  ];
  const effects = [
    ["تبقى مواد صالحة للاستخدام مخزّنة", "box"],
    ["قد يُتخلّص من فائض ذي قيمة", "trash"],
    ["قد لا تصل التبرعات إلى الجهة المناسبة", "route"],
    ["تفقد الجمعيات فرصًا لاستلام مواد مفيدة", "building"],
  ];
  const scattered = [
    { x: 40, y: 20, r: -8, ic: "building" },
    { x: 250, y: 90, r: 6, ic: "phone" },
    { x: 10, y: 250, r: 5, ic: "file" },
    { x: 120, y: 350, r: -6, ic: "pin" },
    { x: 20, y: 490, r: -4, ic: "shield" },
  ];
  return (
    <Slide n={3}>
      <div className="absolute inset-0" style={{ background: `linear-gradient(110deg,#fff 0%,${C.mint} 100%)` }} />
      <Abs style={{ right: 80, top: 56, width: 1760 }}>
        <Kicker>المشكلة الحقيقية</Kicker>
        <H size={56} className="mt-3">
          المشكلة ليست غياب الجمعيات.. <span style={{ color: C.emerald }}>بل صعوبة الوصول إليها</span>
        </H>
      </Abs>

      {/* causes (right) */}
      <Abs style={{ right: 80, top: 250, width: 640 }}>
        <div className="rv text-[26px] font-extrabold mb-4 flex items-center gap-3" style={{ color: C.navy, ...d(0.2) }}>
          <span className="w-3 h-3 rounded-full" style={{ background: C.gold }} /> الأسباب الجذرية
        </div>
        <div className="flex flex-col gap-5">
          {causes.map(([t, ic], i) => (
            <div key={i} className="rv-r flex items-center gap-5 bg-white rounded-[26px] px-6 shadow-float" style={{ height: 124, borderRight: `8px solid ${C.emerald}`, ...d(0.3 + i * 0.15) }}>
              <div className="font-black text-[54px] w-[70px] leading-none" style={{ color: "#C9D9D0" }}>{i + 1}</div>
              <div className="flex-1 text-[29px] font-bold leading-snug" style={{ color: C.navy }}>{t}</div>
              <IconBadge n={ic} size={64} bg={C.mint} />
            </div>
          ))}
        </div>
      </Abs>

      {/* center: searching owner */}
      <Abs style={{ right: 780, top: 250, width: 420, height: 640 }}>
        <svg className="absolute inset-0" width="420" height="640" viewBox="0 0 420 640">
          {scattered.map((s, i) => (
            <path key={i} d={`M 330 300 C 250 ${300 + (s.y + 40 - 300) * 0.3}, ${s.x + 130} ${s.y + 60}, ${s.x + 90} ${s.y + 60}`} fill="none" stroke={C.gold} strokeWidth="2.5" className="flow" strokeLinecap="round" opacity=".8" />
          ))}
        </svg>
        {scattered.map((s, i) => (
          <div key={i} className="rv-pop absolute rounded-[22px] bg-white shadow-float flex items-center justify-center" style={{ left: s.x, top: s.y + 6, width: 100, height: 100, transform: `rotate(${s.r}deg)`, ...d(0.6 + i * 0.12) }}>
            <Icon n={s.ic} size={46} color="#7A8C86" />
            <div className="absolute -top-3 -left-3 w-9 h-9 rounded-full flex items-center justify-center text-white font-black text-[22px]" style={{ background: C.gold }}>؟</div>
          </div>
        ))}
        <div className="rv-pop float absolute flex flex-col items-center" style={{ right: 0, top: 215, width: 160, ...d(0.4) }}>
          <div className="rounded-full g-emerald flex items-center justify-center shadow-float" style={{ width: 130, height: 130, border: `5px solid ${C.gold}` }}>
            <Icon n="user" size={72} color="#fff" />
          </div>
          <div className="mt-3 text-[24px] font-extrabold text-center leading-tight" style={{ color: C.navy }}>صاحب الفائض<br />يبحث..</div>
        </div>
      </Abs>

      {/* effects (left) */}
      <Abs style={{ left: 80, top: 250, width: 560 }}>
        <div className="rv text-[26px] font-extrabold mb-4 flex items-center gap-3" style={{ color: C.navy, ...d(0.4) }}>
          <span className="w-3 h-3 rounded-full" style={{ background: "#C0492B" }} /> النتائج المحتملة
        </div>
        <div className="rounded-[32px] g-navy-em p-7 shadow-float flex flex-col gap-4" style={{ height: 600 }}>
          {effects.map(([t, ic], i) => (
            <div key={i} className="rv flex items-center gap-4 flex-1 rounded-[20px] px-5" style={{ background: "rgba(255,255,255,.09)", ...d(0.7 + i * 0.15) }}>
              <IconBadge n={ic} size={58} bg="rgba(213,168,79,.22)" color={C.gold} />
              <div className="text-[26px] font-bold text-white leading-snug">{t}</div>
            </div>
          ))}
        </div>
      </Abs>
      {/* arrow causes→effects */}
      <Abs style={{ left: 640, top: 530 }}>
        <div className="rv-fade rounded-full flex items-center justify-center" style={{ width: 70, height: 70, background: C.gold, ...d(1.2) }}>
          <Icon n="arrow" size={38} color="#fff" sw={2.4} />
        </div>
      </Abs>

      <Abs style={{ right: 80, top: 910, width: 1760, height: 92 }}>
        <div className="rv h-full rounded-[26px] flex items-center justify-center px-10 text-center bg-white shadow-float text-[30px] font-extrabold" style={{ color: C.emerald, border: `2px solid ${C.gold}`, ...d(1.3) }}>
          الفائض موجود، والجهات المستقبلة موجودة، لكن الوصول بين الطرفين يحتاج إلى تنظيم.
        </div>
      </Abs>
    </Slide>
  );
}

/* ───────────────────────── SLIDE 04 · TRUST ───────────────────────── */
export function S04() {
  const risks = [
    ["انتحال الصفة الخيرية", "user"],
    ["استغلال الفائض تجاريًا", "tag"],
    ["تسرب الموارد إلى وسطاء غير نظاميين", "truck"],
    ["مخاطر البيانات في الأجهزة الإلكترونية", "laptop"],
  ];
  const how = [
    "عرض الجمعيات المرخصة المؤهلة",
    "إظهار فئات الجمع المسموح بها",
    "توفير معلومات الترخيص ذات الصلة",
    "دعم الوصول الموثوق إلى قنوات الاستلام",
    "إتاحة تحديث حالة الترخيص",
  ];
  return (
    <Slide n={4} bg="#EEF4F0">
      <Abs style={{ right: 80, top: 56, width: 1760 }}>
        <Kicker>الثقة والجمع غير المرخّص</Kicker>
        <H size={58} className="mt-3">التبرع لا يحقق غايته دون الثقة في جهة الاستلام</H>
      </Abs>

      {/* unclear channels (right) */}
      <Abs style={{ right: 80, top: 250, width: 820, height: 640 }}>
        <div className="rv-r h-full rounded-[40px] relative overflow-hidden p-10 pb-8" style={{ background: "linear-gradient(160deg,#dfe5e3,#c4cfcc)", border: "3px dashed #8FA19B", ...d(0.2) }}>
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(#8FA19B 1.5px,transparent 1.5px)", backgroundSize: "22px 22px" }} />
          <div className="relative">
            <div className="flex items-center gap-4">
              <IconBadge n="eye" size={64} bg="#fff" color="#5E6F69" />
              <div className="text-[40px] font-black" style={{ color: "#44524E" }}>قنوات غير واضحة</div>
            </div>
            <div className="mt-7 flex flex-col gap-4">
              {risks.map(([t, ic], i) => (
                <div key={i} className="rv flex items-center gap-5 rounded-[22px] px-6 bg-white/70" style={{ height: 106, ...d(0.5 + i * 0.15) }}>
                  <IconBadge n={ic} size={58} bg="#F3DDD5" color="#B0472A" />
                  <div className="flex-1 text-[28px] font-bold" style={{ color: "#3b4a46" }}>{t}</div>
                  <Icon n="alert" size={34} color="#B0472A" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Abs>

      {/* licensed (left) */}
      <Abs style={{ left: 80, top: 250, width: 820, height: 640 }}>
        <div className="rv h-full rounded-[40px] g-emerald relative overflow-hidden p-10 text-white shadow-float" style={d(0.4)}>
          <div className="absolute rounded-full" style={{ left: -140, bottom: -140, width: 420, height: 420, background: "radial-gradient(circle,rgba(149,193,31,.4),transparent 70%)" }} />
          <div className="relative">
            <div className="flex items-center gap-4">
              <IconBadge n="shield" size={64} bg={C.gold} color="#fff" />
              <div className="text-[40px] font-black">جهات مرخصة وموثوقة</div>
            </div>
            <div className="mt-3 text-[24px] font-bold" style={{ color: C.green }}>كيف يسهم «فائض»؟</div>
            <div className="mt-4 flex flex-col gap-3">
              {how.map((t, i) => (
                <div key={i} className="rv flex items-center gap-4 rounded-[18px] px-5" style={{ height: 80, background: "rgba(255,255,255,.1)", ...d(0.8 + i * 0.15) }}>
                  <div className="w-11 h-11 rounded-full flex items-center justify-center shrink-0" style={{ background: C.green }}>
                    <Icon n="check" size={26} color={C.navy} sw={3} />
                  </div>
                  <div className="text-[27px] font-bold">{t}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Abs>

      {/* center verification seal */}
      <Abs style={{ right: 880, top: 470 }}>
        <div className="rv-pop relative flex items-center justify-center" style={{ width: 160, height: 160, ...d(0.9) }}>
          <div className="absolute inset-0 rounded-full" style={{ border: `3px dashed ${C.gold}`, animation: "spinSlow 24s linear infinite" }} />
          <div className="rounded-full flex items-center justify-center g-gold shadow-float" style={{ width: 124, height: 124, border: "5px solid #fff" }}>
            <Icon n="shield" size={68} color="#fff" sw={2} />
          </div>
        </div>
      </Abs>

      <Abs style={{ right: 80, top: 912, width: 1760, height: 84 }}>
        <div className="rv h-full rounded-[22px] flex items-center gap-5 px-8 bg-white shadow-float" style={{ borderRight: `8px solid ${C.gold}`, ...d(1.5) }}>
          <Icon n="alert" size={36} color={C.gold} />
          <div className="text-[25px] font-semibold" style={{ color: C.char }}>
            لا تدّعي المنصة القضاء على الاحتيال كليًا؛ دورها دعم الوصول الموثوق إلى قنوات الاستلام المرخصة وتقليل الغموض حولها.
          </div>
        </div>
      </Abs>
    </Slide>
  );
}
