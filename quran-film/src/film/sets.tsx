import React from "react";
import { C } from "./theme";
import { Star8 } from "./figures";

/** سماء متدرجة بحسب وقت اليوم (0 = ليل، 0.5 = شروق ذهبي، 1 = نهار) */
export const Sky: React.FC<{ t: number; id: string }> = ({ t, id }) => {
  const top = t < 0.5 ? mix("#050C1A", "#14254A", t * 2) : mix("#14254A", "#5D86B5", (t - 0.5) * 2);
  const mid = t < 0.5 ? mix("#0B1630", "#7A5A6A", t * 2) : mix("#7A5A6A", "#A9C3DB", (t - 0.5) * 2);
  const hor = t < 0.5 ? mix("#14203A", "#F0B46A", t * 2) : mix("#F0B46A", "#F3E3C4", (t - 0.5) * 2);
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="0.6" stopColor={mid} />
          <stop offset="1" stopColor={hor} />
        </linearGradient>
      </defs>
      <rect x={-400} y={-400} width={2720} height={1880} fill={`url(#${id})`} />
    </>
  );
};

export const mix = (a: string, b: string, t: number) => {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const k = Math.max(0, Math.min(1, t));
  const ch = (s: number) => [(s >> 16) & 255, (s >> 8) & 255, s & 255];
  const [r1, g1, b1] = ch(pa);
  const [r2, g2, b2] = ch(pb);
  const h = (v: number) => Math.round(v).toString(16).padStart(2, "0");
  return `#${h(r1 + (r2 - r1) * k)}${h(g1 + (g2 - g1) * k)}${h(b1 + (b2 - b1) * k)}`;
};

export const Sun: React.FC<{ x: number; y: number; r?: number; intensity?: number }> = ({ x, y, r = 70, intensity = 1 }) => (
  <g opacity={intensity}>
    <circle cx={x} cy={y} r={r * 9} fill="url(#glowGold)" opacity={0.75} />
    <circle cx={x} cy={y} r={r * 3.2} fill="url(#glowGold)" opacity={1} />
    <circle cx={x} cy={y} r={r * 1.35} fill="#FFE2A0" opacity={0.55} filter="url(#soft)" />
    <circle cx={x} cy={y} r={r} fill="#FFF6DC" />
    <circle cx={x} cy={y} r={r * 1.9} fill="none" stroke="#FFE7B0" strokeWidth={2} opacity={0.18} />
  </g>
);

/** أشعة ضوء (God rays) */
export const Rays: React.FC<{ x: number; y: number; count?: number; len?: number; spread?: number; rot?: number; opacity?: number }> = ({
  x,
  y,
  count = 9,
  len = 1400,
  spread = 80,
  rot = 90,
  opacity = 0.35,
}) => (
  <g opacity={opacity} style={{ mixBlendMode: "screen" }}>
    {new Array(count).fill(0).map((_, i) => {
      const a = ((rot - spread / 2 + (spread / (count - 1)) * i) * Math.PI) / 180;
      const w = 0.035 + (i % 3) * 0.012;
      const x1 = x + Math.cos(a - w) * len;
      const y1 = y + Math.sin(a - w) * len;
      const x2 = x + Math.cos(a + w) * len;
      const y2 = y + Math.sin(a + w) * len;
      return <path key={i} d={`M ${x} ${y} L ${x1} ${y1} L ${x2} ${y2} Z`} fill="url(#beamG)" />;
    })}
  </g>
);

/** مسجد سعودي (قبة ومئذنتان ونوافذ مضيئة) */
export const MosqueSkyline: React.FC<{ x: number; y: number; scale?: number; color?: string; windows?: number; rim?: number }> = ({
  x,
  y,
  scale = 1,
  color = C.navy,
  windows = 0.8,
  rim = 0.6,
}) => {
  const arches = [-330, -240, -150, 150, 240, 330];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* المئذنتان */}
      {[-400, 400].map((mx) => (
        <g key={mx}>
          <rect x={mx - 22} y={-700} width={44} height={700} fill={color} />
          <rect x={mx - 36} y={-575} width={72} height={18} fill={color} />
          <rect x={mx - 30} y={-557} width={60} height={8} fill={C.gold} opacity={rim * 0.8} />
          <rect x={mx - 16} y={-760} width={32} height={60} fill={color} />
          <path d={`M ${mx - 22} -760 L ${mx} -850 L ${mx + 22} -760 Z`} fill={color} />
          <line x1={mx} y1={-850} x2={mx} y2={-885} stroke={C.gold} strokeWidth={4} opacity={rim} />
          <rect x={mx - 6} y={-520} width={12} height={40} rx={6} fill={C.goldLight} opacity={windows * 0.8} />
          <line x1={mx + 22} y1={-700} x2={mx + 22} y2={0} stroke={C.goldLight} strokeWidth={2} opacity={rim * 0.5} />
        </g>
      ))}
      {/* القاعة */}
      <rect x={-460} y={-270} width={920} height={270} fill={color} />
      <rect x={-470} y={-285} width={940} height={18} fill={color} />
      <rect x={-470} y={-270} width={940} height={4} fill={C.gold} opacity={rim * 0.7} />
      {/* الأسطوانة والقبة */}
      <rect x={-180} y={-345} width={360} height={80} fill={color} />
      <path d="M -200 -345 C -210 -470 -70 -520 0 -590 C 70 -520 210 -470 200 -345 Z" fill={color} />
      <path d="M 0 -590 C 70 -520 210 -470 200 -345" stroke={C.goldLight} strokeWidth={3} fill="none" opacity={rim} />
      <line x1={0} y1={-590} x2={0} y2={-640} stroke={C.gold} strokeWidth={5} />
      <circle cx={0} cy={-655} r={12} fill="none" stroke={C.gold} strokeWidth={4} />
      {/* نوافذ مقوسة */}
      {arches.map((ax) => (
        <path
          key={ax}
          d={`M ${ax - 24} -40 L ${ax - 24} -150 Q ${ax - 24} -190 ${ax} -208 Q ${ax + 24} -190 ${ax + 24} -150 L ${ax + 24} -40 Z`}
          fill={C.goldLight}
          opacity={windows}
        />
      ))}
      {/* الباب */}
      <path d="M -60 0 L -60 -150 Q -60 -210 0 -235 Q 60 -210 60 -150 L 60 0 Z" fill={C.goldLight} opacity={windows} />
      <path d="M -60 0 L -60 -150 Q -60 -210 0 -235 Q 60 -210 60 -150 L 60 0" stroke={C.gold} strokeWidth={4} fill="none" />
      {[-130, -100, 100, 130].map((cx) => (
        <rect key={cx} x={cx - 6} y={-230} width={12} height={230} fill={C.gold} opacity={0.35 * rim} />
      ))}
    </g>
  );
};

/** بيوت نجدية بطين وشرفات مثلثة */
export const NajdiHouses: React.FC<{ x: number; y: number; count?: number; seed?: number; light?: number }> = ({ x, y, count = 6, seed = 1, light = 0.6 }) => {
  let cx = 0;
  const items: React.ReactNode[] = [];
  for (let i = 0; i < count; i++) {
    const rnd = Math.abs(Math.sin((i + 1) * 91.7 * seed));
    const w = 220 + rnd * 180;
    const h = 200 + ((rnd * 997) % 1) * 160;
    const crenels = Math.floor(w / 36);
    items.push(
      <g key={i} transform={`translate(${cx} 0)`}>
        <rect x={0} y={-h} width={w} height={h} fill={i % 2 ? C.clay : "#A9794C"} />
        <rect x={0} y={-h} width={w} height={h} fill={C.navy} opacity={0.15} />
        {new Array(crenels).fill(0).map((_, k) => (
          <path key={k} d={`M ${k * 36 + 6} ${-h} l 12 -22 l 12 22 z`} fill={i % 2 ? C.clay : "#A9794C"} />
        ))}
        {new Array(Math.max(1, Math.floor(w / 110))).fill(0).map((_, k) => (
          <g key={k}>
            <rect x={40 + k * 110} y={-h + 60} width={30} height={46} fill={C.goldLight} opacity={light} />
            <path d={`M ${40 + k * 110} ${-h + 60} l 15 -14 l 15 14 z`} fill={C.clayDark} />
          </g>
        ))}
        <rect x={w * 0.5 - 24} y={-110} width={48} height={110} fill="#5A3A22" />
        <rect x={w * 0.5 - 24} y={-110} width={48} height={110} fill="none" stroke={C.gold} strokeWidth={2} opacity={0.5} />
      </g>,
    );
    cx += w + 10;
  }
  return <g transform={`translate(${x} ${y})`}>{items}</g>;
};

export const Palm: React.FC<{ x: number; y: number; s?: number; sway?: number; color?: string }> = ({ x, y, s = 1, sway = 0, color = "#1F3324" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -8 0 Q -14 -200 6 -380 L 16 -380 Q 4 -200 10 0 Z" fill="#4A3423" />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => {
      const a = -160 + i * 25 + sway;
      return (
        <path
          key={i}
          d="M 0 0 Q 70 -40 160 10 Q 80 -20 0 8 Z"
          fill={color}
          transform={`translate(10 -382) rotate(${a})`}
        />
      );
    })}
  </g>
);

/** ساعة حائط */
export const Clock: React.FC<{ x: number; y: number; r: number; minutes: number }> = ({ x, y, r, minutes }) => {
  const mA = (minutes / 60) * 360;
  const hA = (minutes / 720) * 360;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r * 1.08} fill={C.goldDeep} />
      <circle r={r} fill="#F1E8D4" />
      {new Array(12).fill(0).map((_, i) => (
        <line key={i} x1={0} y1={-r * 0.82} x2={0} y2={-r * (i % 3 === 0 ? 0.68 : 0.75)} stroke={C.navy} strokeWidth={i % 3 === 0 ? r * 0.05 : r * 0.025} transform={`rotate(${i * 30})`} />
      ))}
      <line x1={0} y1={r * 0.1} x2={0} y2={-r * 0.48} stroke={C.navy} strokeWidth={r * 0.06} strokeLinecap="round" transform={`rotate(${hA})`} />
      <line x1={0} y1={r * 0.12} x2={0} y2={-r * 0.72} stroke={C.navy} strokeWidth={r * 0.035} strokeLinecap="round" transform={`rotate(${mA})`} />
      <circle r={r * 0.05} fill={C.gold} />
    </g>
  );
};

/** مجلس منزلي سعودي (جلسة أرضية بنقش السدو) */
export const Majlis: React.FC<{ warm?: number; dusk?: number }> = ({ warm = 0.6, dusk = 0.5 }) => (
  <g>
    <rect x={-200} y={-200} width={2320} height={1480} fill="#2A2230" />
    <rect x={-200} y={-200} width={2320} height={1000} fill="#3B3040" />
    {/* نافذة بإضاءة الغروب */}
    <g transform="translate(260 170)">
      <rect width={360} height={430} fill={mix("#1D2748", "#E9A85F", dusk)} />
      <rect width={360} height={430} fill="none" stroke="#5B4632" strokeWidth={18} />
      <line x1={180} y1={0} x2={180} y2={430} stroke="#5B4632" strokeWidth={10} />
      <line x1={0} y1={215} x2={360} y2={215} stroke="#5B4632" strokeWidth={10} />
    </g>
    <path d="M 260 600 L 620 600 L 900 1080 L 80 1080 Z" fill={C.goldLight} opacity={0.12 * dusk} />
    {/* زخرفة جدارية */}
    {new Array(8).fill(0).map((_, i) => (
      <Star8 key={i} x={800 + i * 150} y={150} r={26} stroke={C.gold} sw={1.5} opacity={0.18} />
    ))}
    {/* أرضية وسجاد */}
    <rect x={-200} y={800} width={2320} height={480} fill="#3A1B1F" />
    <rect x={200} y={860} width={1520} height={260} fill={C.carpet} />
    <rect x={220} y={880} width={1480} height={220} fill="none" stroke={C.gold} strokeWidth={3} opacity={0.4} />
    {/* جلسة أرضية بنقش السدو */}
    <rect x={-100} y={700} width={2120} height={110} fill="#6B2228" />
    {new Array(30).fill(0).map((_, i) => (
      <path key={i} d={`M ${-100 + i * 72} 735 l 36 -18 l 36 18 l -36 18 z`} fill={i % 2 ? "#EADCC0" : "#151515"} opacity={0.75} />
    ))}
    <rect x={-100} y={620} width={2120} height={90} rx={14} fill="#7C2C30" />
    <rect x={-100} y={700} width={2120} height={110} fill="#000" opacity={0.15} />
    {/* مصباح دافئ */}
    <circle cx={1560} cy={420} r={260} fill="url(#glowGold)" opacity={warm * 0.6} />
  </g>
);

/** داخل المسجد بمنظور عمقي: أقواس وأعمدة وأشعة ضوء وسجاد */
export const MosqueInterior: React.FC<{ light?: number; depth?: number; carpetRows?: boolean }> = ({ light = 1, depth = 6, carpetRows = true }) => {
  const vpX = 960;
  const vpY = 470;
  const layers = new Array(depth).fill(0).map((_, i) => depth - 1 - i);
  return (
    <g>
      <rect x={-200} y={-200} width={2320} height={1480} fill="#E7D7B8" />
      {/* جدار القبلة مع محراب مضيء */}
      <rect x={vpX - 260} y={vpY - 260} width={520} height={330} fill="#F3E6C9" />
      <path d={`M ${vpX - 70} ${vpY + 70} L ${vpX - 70} ${vpY - 60} Q ${vpX - 70} ${vpY - 150} ${vpX} ${vpY - 190} Q ${vpX + 70} ${vpY - 150} ${vpX + 70} ${vpY - 60} L ${vpX + 70} ${vpY + 70} Z`} fill={C.goldLight} />
      <path d={`M ${vpX - 70} ${vpY + 70} L ${vpX - 70} ${vpY - 60} Q ${vpX - 70} ${vpY - 150} ${vpX} ${vpY - 190} Q ${vpX + 70} ${vpY - 150} ${vpX + 70} ${vpY - 60} L ${vpX + 70} ${vpY + 70}`} fill="none" stroke={C.gold} strokeWidth={6} />
      <circle cx={vpX} cy={vpY - 40} r={260} fill="url(#glowGold)" opacity={0.7 * light} />
      {/* الأرضية */}
      <path d={`M -200 1280 L ${vpX - 260} ${vpY + 70} L ${vpX + 260} ${vpY + 70} L 2120 1280 Z`} fill={C.carpet} />
      {carpetRows
        ? new Array(14).fill(0).map((_, i) => {
            const t = Math.pow((i + 1) / 14, 1.8);
            const yy = vpY + 70 + (1280 - vpY - 70) * t;
            const half = 260 + (1160 - 260) * t;
            return <line key={i} x1={vpX - half} y1={yy} x2={vpX + half} y2={yy} stroke={C.gold} strokeWidth={1 + t * 3} opacity={0.35} />;
          })
        : null}
      {/* السقف */}
      <path d={`M -200 -200 L ${vpX - 260} ${vpY - 260} L ${vpX + 260} ${vpY - 260} L 2120 -200 Z`} fill="#D9C6A2" />
      {/* صفوف الأقواس */}
      {layers.map((i) => {
        const s = 1 / (1 + i * 0.42);
        const w = 2000 * s;
        const h = 1300 * s;
        const cx = vpX;
        const top = vpY - h * 0.55;
        const bottom = vpY + h * 0.45;
        const shade = mix("#5A4630", "#E9DAB9", i / depth);
        const archW = w * 0.36;
        const archTop = top + h * 0.12;
        const d = `M ${cx - w / 2} ${top} L ${cx + w / 2} ${top} L ${cx + w / 2} ${bottom} L ${cx + archW / 2} ${bottom} L ${cx + archW / 2} ${archTop + h * 0.25} Q ${cx + archW / 2} ${archTop + h * 0.05} ${cx} ${archTop} Q ${cx - archW / 2} ${archTop + h * 0.05} ${cx - archW / 2} ${archTop + h * 0.25} L ${cx - archW / 2} ${bottom} L ${cx - w / 2} ${bottom} Z`;
        const sideArch = (dir: number) => {
          const ox = cx + dir * archW * 1.05;
          const aw = archW * 0.7;
          return `M ${ox - aw / 2} ${bottom} L ${ox - aw / 2} ${archTop + h * 0.32} Q ${ox - aw / 2} ${archTop + h * 0.15} ${ox} ${archTop + h * 0.1} Q ${ox + aw / 2} ${archTop + h * 0.15} ${ox + aw / 2} ${archTop + h * 0.32} L ${ox + aw / 2} ${bottom} Z`;
        };
        return (
          <g key={i}>
            <path d={d} fill={shade} />
            <path d={sideArch(-1)} fill={mix(shade, "#F3E6C9", 0.45)} />
            <path d={sideArch(1)} fill={mix(shade, "#F3E6C9", 0.45)} />
            <path
              d={`M ${cx + archW / 2} ${bottom} L ${cx + archW / 2} ${archTop + h * 0.25} Q ${cx + archW / 2} ${archTop + h * 0.05} ${cx} ${archTop} Q ${cx - archW / 2} ${archTop + h * 0.05} ${cx - archW / 2} ${archTop + h * 0.25} L ${cx - archW / 2} ${bottom}`}
              fill="none"
              stroke={C.gold}
              strokeWidth={6 * s}
              opacity={0.75}
            />
            {/* فانوس معلّق */}
            <line x1={cx} y1={top} x2={cx} y2={archTop + h * 0.08} stroke="#3A2A1A" strokeWidth={2 * s} />
            <circle cx={cx} cy={archTop + h * 0.1} r={60 * s} fill="url(#glowGold)" opacity={light} />
            <path d={`M ${cx - 10 * s} ${archTop + h * 0.08} L ${cx + 10 * s} ${archTop + h * 0.08} L ${cx + 14 * s} ${archTop + h * 0.12} L ${cx} ${archTop + h * 0.14} L ${cx - 14 * s} ${archTop + h * 0.12} Z`} fill={C.goldLight} />
          </g>
        );
      })}
    </g>
  );
};

/** مصحف مفتوح بلقطة قريبة — سطور مجرّدة بدل نص مولَّد (احترامًا لدقة النص القرآني) */
export const OpenMushaf: React.FC<{ x: number; y: number; scale?: number; highlight?: number; lineHi?: number; turn?: number; close?: number }> = ({
  x,
  y,
  scale = 1,
  highlight = -1,
  lineHi = 0,
  turn = 0,
  close = 0,
}) => {
  const pw = 520;
  const ph = 700;
  const lines = 13;
  const page = (side: 1 | -1, k: number) => (
    <g key={`${side}-${k}`} transform={`translate(${side === 1 ? 0 : -pw} 0)`}>
      <rect width={pw} height={ph} fill="url(#pageG)" />
      <rect x={34} y={40} width={pw - 68} height={ph - 80} fill="none" stroke={C.gold} strokeWidth={5} />
      <rect x={44} y={50} width={pw - 88} height={ph - 100} fill="none" stroke="#2C4A3A" strokeWidth={1.5} opacity={0.7} />
      {new Array(lines).fill(0).map((_, i) => {
        const yy = 92 + i * ((ph - 170) / (lines - 1));
        const segs = 5 + ((i * 7 + k) % 4);
        const isHi = side === 1 && i === highlight;
        return (
          <g key={i}>
            {isHi ? <rect x={62} y={yy - 16} width={(pw - 124) * lineHi} height={30} rx={8} fill={C.goldLight} opacity={0.55} transform={`translate(${pw - 124 - (pw - 124) * lineHi} 0)`} /> : null}
            {new Array(segs).fill(0).map((__, j) => {
              const sw = (pw - 130) / segs;
              return <path key={j} d={`M ${66 + j * sw + 6} ${yy} q ${sw * 0.25} -6 ${sw * 0.5} 0 t ${sw * 0.42} 0`} stroke="#1E1A14" strokeWidth={3.2} fill="none" opacity={0.78} strokeLinecap="round" />;
            })}
          </g>
        );
      })}
      <Star8 x={pw / 2} y={ph - 24} r={9} stroke={C.gold} sw={1.5} />
    </g>
  );
  const leftSquash = 1 - close;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx={0} cy={ph + 30} rx={pw * 1.15} ry={40} fill="#000" opacity={0.35} />
      {/* الغلاف */}
      <rect x={-pw - 14} y={-12} width={pw * 2 + 28} height={ph + 24} rx={10} fill="#1E3A2C" />
      <rect x={-pw - 14} y={-12} width={pw * 2 + 28} height={ph + 24} rx={10} fill="none" stroke={C.gold} strokeWidth={3} />
      {page(1, 1)}
      <g transform={`scale(${leftSquash} 1)`}>{page(-1, 2)}</g>
      {close > 0.02 ? (
        <g transform={`scale(${close} 1)`}>
          <rect x={-pw - 14} y={-12} width={pw + 14} height={ph + 24} rx={10} fill="#1E3A2C" />
          <Star8 x={-pw / 2} y={ph / 2} r={90} stroke={C.gold} sw={4} />
          <Star8 x={-pw / 2} y={ph / 2} r={60} stroke={C.goldLight} sw={2} rot={22.5} />
        </g>
      ) : null}
      {turn > 0 && turn < 1 ? (
        <g transform={`scale(${Math.cos(turn * Math.PI)} 1)`}>
          <rect x={0} width={pw} height={ph} fill="url(#pageG)" opacity={0.95} />
        </g>
      ) : null}
      <line x1={0} y1={0} x2={0} y2={ph} stroke="#8C7A5A" strokeWidth={3} opacity={0.5} />
    </g>
  );
};
