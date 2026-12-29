import type { CSSProperties, ReactNode } from "react";
import cover from "./assets/cover.jpg";
import food from "./assets/food.jpg";
import electronics from "./assets/electronics.jpg";
import textiles from "./assets/textiles.jpg";
import paper from "./assets/paper.jpg";
import furniture from "./assets/furniture.jpg";
import appliances from "./assets/appliances.jpg";
import facility from "./assets/facility.jpg";
import community from "./assets/community.jpg";

export const IMG = { cover, food, electronics, textiles, paper, furniture, appliances, facility, community };

export const C = {
  emerald: "#075E47",
  green: "#95C11F",
  navy: "#142C3E",
  gold: "#D5A84F",
  mint: "#E7F5ED",
  off: "#F8FAF8",
  char: "#263238",
};

const P: Record<string, ReactNode> = {
  building: <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6M9 10h.01M15 10h.01" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
      <path d="M8.5 12l2.5 2.5L16 9.5" />
    </>
  ),
  clipboard: <path d="M9 4h6v3H9zM7 5H5v16h14V5h-2M9 12h6M9 16h4" />,
  phone: (
    <>
      <rect x="7" y="2" width="10" height="20" rx="2.5" />
      <path d="M11 18.5h2" />
    </>
  ),
  shirt: <path d="M8 3L3 6l2 4 3-1v12h8V9l3 1 2-4-5-3c-.5 1.5-2 2.5-4 2.5S8.5 4.5 8 3z" />,
  sofa: <path d="M4 11V8a3 3 0 013-3h10a3 3 0 013 3v3M2 13a2 2 0 014 0v2h12v-2a2 2 0 014 0v5H2zM5 18v2M19 18v2" />,
  washer: (
    <>
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <circle cx="12" cy="14" r="4.5" />
      <path d="M8 6h.01M11 6h.01" />
    </>
  ),
  laptop: <path d="M4 5h16v10H4zM2 19h20" />,
  apple: (
    <>
      <path d="M12 7c-2-2-7-1-7 4 0 5 3 9 5 9 1 0 1-.5 2-.5s1 .5 2 .5c2 0 5-4 5-9 0-5-5-6-7-4z" />
      <path d="M12 7c0-2 1-4 3-4" />
    </>
  ),
  book: <path d="M2 4h7a3 3 0 013 3v13a2 2 0 00-2-2H2zM22 4h-7a3 3 0 00-3 3v13a2 2 0 012-2h8z" />,
  recycle: <path d="M21 12a9 9 0 11-3-6.7M21 4v5h-5" />,
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6M16 4.5a3.5 3.5 0 010 7M18 14c2.5.5 4 2.5 4 5" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.5-7 8-7s8 3 8 7" />
    </>
  ),
  chart: <path d="M4 20V10M10 20V4M16 20v-8M22 20H2" />,
  database: (
    <>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </>
  ),
  alert: <path d="M12 3l10 18H2zM12 10v5M12 18h.01" />,
  x: <path d="M6 6l12 12M18 6L6 18" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  megaphone: <path d="M3 11v3a1 1 0 001 1h3l9 5V5L7 10H4a1 1 0 00-1 1zM19 9a4 4 0 010 6" />,
  coins: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v10M9.5 9.5c0-1 1-1.5 2.5-1.5s2.5.7 2.5 1.7-1 1.4-2.5 1.8-2.5.8-2.5 1.8 1 1.7 2.5 1.7 2.5-.5 2.5-1.5" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.2" />
    </>
  ),
  heart: <path d="M12 21s-8-5-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 6-8 11-8 11z" />,
  box: <path d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8" />,
  file: <path d="M6 2h8l5 5v15H6zM14 2v5h5M9 13h7M9 17h5" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  bank: <path d="M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 21h18" />,
  layers: <path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5" />,
  link: <path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1" />,
  trend: <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />,
  calendar: <path d="M4 6h16v15H4zM4 10h16M8 3v4M16 3v4" />,
  eye: (
    <>
      <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  lock: <path d="M5 11h14v10H5zM8 11V7a4 4 0 018 0v4" />,
  leaf: <path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15M5 19c3-5 6-8 10-10" />,
  trash: <path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14" />,
  truck: (
    <>
      <path d="M2 6h12v10H2zM14 9h4l4 4v3h-8z" />
      <circle cx="6" cy="18" r="2" />
      <circle cx="17" cy="18" r="2" />
    </>
  ),
  warehouse: <path d="M3 21V9l9-5 9 5v12M7 21v-8h10v8" />,
  tag: <path d="M3 12V3h9l9 9-9 9zM7.5 7.5h.01" />,
  arrow: <path d="M19 12H5M11 6l-6 6 6 6" />,
  qr: <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM20 14v7M14 20h3" />,
  chat: <path d="M4 4h16v12H9l-5 4z" />,
  hand: <path d="M7 12V6a1.5 1.5 0 013 0v5M10 11V4.5a1.5 1.5 0 013 0V11M13 11V6a1.5 1.5 0 013 0v7l2-2a1.5 1.5 0 012 2l-4 7H10l-5-5a1.5 1.5 0 012-2z" />,
  scale: <path d="M12 3v18M5 7h14M5 7l-3 7a3 3 0 006 0zM19 7l-3 7a3 3 0 006 0zM8 21h8" />,
  gear: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" />
    </>
  ),
  mobileapp: (
    <>
      <rect x="6" y="2" width="12" height="20" rx="2.5" />
      <path d="M9 8h6M9 12h6M9 16h3" />
    </>
  ),
  route: <path d="M6 19a2 2 0 100-4 2 2 0 000 4zM18 9a2 2 0 100-4 2 2 0 000 4zM8 17h6a3 3 0 000-6h-4a3 3 0 010-6h6" />,
  award: (
    <>
      <circle cx="12" cy="9" r="6" />
      <path d="M8.5 14L7 22l5-3 5 3-1.5-8" />
    </>
  ),
};

export function Icon({
  n,
  size = 32,
  color = "currentColor",
  sw = 1.7,
  style,
}: {
  n: string;
  size?: number;
  color?: string;
  sw?: number;
  style?: CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
    >
      {P[n]}
    </svg>
  );
}

export function Img({
  src,
  className = "",
  style,
  pos = "center",
}: {
  src: string;
  className?: string;
  style?: CSSProperties;
  pos?: string;
}) {
  return (
    <div
      className={className}
      style={{ backgroundImage: `url(${src})`, backgroundSize: "cover", backgroundPosition: pos, ...style }}
    />
  );
}

/** Slide frame: background + footer chrome */
export function Slide({
  n,
  dark = false,
  bg,
  children,
  footer = true,
}: {
  n: number;
  dark?: boolean;
  bg?: string;
  children: ReactNode;
  footer?: boolean;
}) {
  return (
    <div className="slide" style={{ background: bg ?? (dark ? undefined : C.off), color: dark ? "#fff" : C.char }}>
      {dark && !bg && <div className="absolute inset-0 g-dark" />}
      {children}
      {footer && (
        <div
          className="absolute bottom-0 right-0 left-0 flex items-center justify-between px-[80px] h-[56px] z-30"
          style={{ color: dark ? "rgba(255,255,255,.55)" : "rgba(38,50,56,.5)", fontSize: 18 }}
        >
          <div className="flex items-center gap-3">
            <span className="font-black text-[24px]" style={{ color: dark ? C.gold : C.emerald }}>
              فائض
            </span>
            <span>لأن العطاء يستحق الثقة</span>
          </div>
          <div className="flex items-center gap-3 font-bold" style={{ direction: "ltr" }}>
            <span style={{ color: dark ? C.green : C.emerald }}>{String(n).padStart(2, "0")}</span>
            <span>/ 17</span>
          </div>
        </div>
      )}
    </div>
  );
}

export function Kicker({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <div className="flex items-center gap-3 rv" style={{ color: dark ? C.gold : C.emerald }}>
      <span className="inline-block w-10 h-[3px] rounded" style={{ background: dark ? C.gold : C.green }} />
      <span className="text-[24px] font-bold tracking-wide">{children}</span>
    </div>
  );
}

export function H({
  children,
  size = 60,
  dark = false,
  className = "",
  style,
}: {
  children: ReactNode;
  size?: number;
  dark?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <h1
      className={"font-black rv " + className}
      style={{ fontSize: size, lineHeight: 1.25, color: dark ? "#fff" : C.navy, margin: 0, "--d": ".1s", ...style } as CSSProperties}
    >
      {children}
    </h1>
  );
}

type TagKind = "target" | "research" | "assume" | "expected" | "verify";
const TAGS: Record<TagKind, [string, string, string]> = {
  target: ["هدف تخطيطي", "#E8F2C4", "#5C7A0A"],
  research: ["إحصائية بحثية", "#DDE7EE", "#142C3E"],
  assume: ["تقدير تخطيطي", "#F6EACB", "#8A6516"],
  expected: ["نتيجة متوقعة", "#E7F5ED", "#075E47"],
  verify: ["يتطلب التحقق من المصدر", "#FBE3DC", "#9B3B22"],
};
export function Tag({ kind, label, dark = false }: { kind: TagKind; label?: string; dark?: boolean }) {
  const [t, bg, fg] = TAGS[kind];
  return (
    <span
      className="inline-flex items-center rounded-full px-4 py-[3px] text-[18px] font-bold whitespace-nowrap"
      style={{
        background: dark ? "rgba(255,255,255,.12)" : bg,
        color: dark ? "#fff" : fg,
        border: dark ? "1px solid rgba(255,255,255,.25)" : "none",
      }}
    >
      {label ?? t}
    </span>
  );
}

export function IconBadge({
  n,
  size = 72,
  bg = C.mint,
  color = C.emerald,
  round = true,
  iconSize,
  className = "",
  style,
}: {
  n: string;
  size?: number;
  bg?: string;
  color?: string;
  round?: boolean;
  iconSize?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={"flex items-center justify-center shrink-0 " + className}
      style={{ width: size, height: size, background: bg, borderRadius: round ? "50%" : size * 0.28, color, ...style }}
    >
      <Icon n={n} size={iconSize ?? size * 0.5} color={color} />
    </div>
  );
}

/** Absolute-position helper */
export function Abs({
  children,
  className = "",
  style,
}: {
  children?: ReactNode;
  className?: string;
  style: CSSProperties;
}) {
  return (
    <div className={"absolute " + className} style={style}>
      {children}
    </div>
  );
}

export const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
