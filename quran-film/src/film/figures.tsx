import React from "react";
import { C } from "./theme";

/** تعريفات التدرجات المشتركة (تُضمَّن داخل كل SVG) */
export const Defs: React.FC = () => (
  <defs>
    <linearGradient id="thobeG" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#FFFFFF" />
      <stop offset="0.55" stopColor={C.thobe} />
      <stop offset="1" stopColor={C.thobeShade} />
    </linearGradient>
    <linearGradient id="bishtG" x1="0" x2="1">
      <stop offset="0" stopColor="#4C3624" />
      <stop offset="1" stopColor="#241810" />
    </linearGradient>
    <radialGradient id="skinG" cx="0.4" cy="0.35" r="0.7">
      <stop offset="0" stopColor="#D8AC82" />
      <stop offset="1" stopColor={C.skinShade} />
    </radialGradient>
    <linearGradient id="goldG" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor={C.goldLight} />
      <stop offset="0.5" stopColor={C.gold} />
      <stop offset="1" stopColor={C.goldDeep} />
    </linearGradient>
    <linearGradient id="pageG" x1="0" x2="1">
      <stop offset="0" stopColor="#E9DDC2" />
      <stop offset="0.5" stopColor="#FBF5E6" />
      <stop offset="1" stopColor="#E9DDC2" />
    </linearGradient>
    <radialGradient id="glowGold" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor={C.goldLight} stopOpacity="0.9" />
      <stop offset="0.4" stopColor={C.gold} stopOpacity="0.35" />
      <stop offset="1" stopColor={C.gold} stopOpacity="0" />
    </radialGradient>
    <radialGradient id="glowBlue" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#BFE0FF" stopOpacity="0.95" />
      <stop offset="0.35" stopColor={C.phone} stopOpacity="0.35" />
      <stop offset="1" stopColor={C.phone} stopOpacity="0" />
    </radialGradient>
    <linearGradient id="rimG" x1="0" x2="1">
      <stop offset="0" stopColor={C.goldLight} stopOpacity="0" />
      <stop offset="0.62" stopColor={C.goldLight} stopOpacity="0" />
      <stop offset="1" stopColor={C.goldLight} stopOpacity="0.95" />
    </linearGradient>
    <linearGradient id="rimGL" x1="1" x2="0">
      <stop offset="0" stopColor={C.goldLight} stopOpacity="0" />
      <stop offset="0.62" stopColor={C.goldLight} stopOpacity="0" />
      <stop offset="1" stopColor={C.goldLight} stopOpacity="0.95" />
    </linearGradient>
    <linearGradient id="shadeG" x1="0" x2="1">
      <stop offset="0" stopColor="#1B2236" stopOpacity="0.32" />
      <stop offset="0.45" stopColor="#1B2236" stopOpacity="0" />
    </linearGradient>
    <linearGradient id="hazeG" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor={C.goldLight} stopOpacity="0" />
      <stop offset="0.7" stopColor={C.goldLight} stopOpacity="0.28" />
      <stop offset="1" stopColor={C.goldLight} stopOpacity="0.05" />
    </linearGradient>
    <filter id="dof1" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="3" /></filter>
    <filter id="dof2" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="7" /></filter>
    <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
    <linearGradient id="beamG" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor={C.goldLight} stopOpacity="0.55" />
      <stop offset="1" stopColor={C.goldLight} stopOpacity="0" />
    </linearGradient>
  </defs>
);

export type FigureKind = "child" | "small" | "student" | "youth" | "father" | "teacher";

const SPEC: Record<FigureKind, { H: number; W: number; head: "cap" | "ghutra" | "shemagh"; beard: boolean; bisht: boolean }> = {
  small: { H: 118, W: 48, head: "cap", beard: false, bisht: false },
  child: { H: 150, W: 58, head: "cap", beard: false, bisht: false },
  student: { H: 158, W: 60, head: "cap", beard: false, bisht: false },
  youth: { H: 192, W: 72, head: "ghutra", beard: false, bisht: false },
  father: { H: 200, W: 78, head: "shemagh", beard: true, bisht: false },
  teacher: { H: 198, W: 78, head: "ghutra", beard: true, bisht: true },
};

type FigureProps = {
  x: number;
  y: number;
  kind: FigureKind;
  scale?: number;
  pose?: "stand" | "walk" | "sit";
  facing?: 1 | -1;
  phase?: number; // طور المشي
  wave?: number; // 0..1 رفع اليد للتحية
  holdTray?: boolean;
  headNod?: number; // إيماءة الرأس بالدرجات
  hand?: number; // 0..1 مدّ اليد للأمام (تشجيع / تسليم)
  heightOverride?: number;
  opacity?: number;
  glow?: number;
  rim?: number; // شدة إضاءة الحافة
  rimSide?: 1 | -1; // جهة مصدر الضوء
};

/** شخصية سعودية بأسلوب سينمائي مبسّط (ثوب أبيض، طاقية/غترة/شماغ، بشت للمعلم) */
export const Figure: React.FC<FigureProps> = ({
  x,
  y,
  kind,
  scale = 1,
  pose = "stand",
  facing = 1,
  phase = 0,
  wave = 0,
  holdTray = false,
  headNod = 0,
  hand = 0,
  heightOverride,
  opacity = 1,
  glow = 0,
  rim = 0.85,
  rimSide = 1,
}) => {
  const sp = SPEC[kind];
  const Hh = heightOverride ?? sp.H;
  const Wd = sp.W * (Hh / sp.H);
  const sit = pose === "sit";
  const top = sit ? Hh * 0.62 : Hh;
  const r = Hh * 0.085;
  const bob = pose === "walk" ? Math.abs(Math.sin(phase)) * -3 : 0;
  const headCy = -top + r + bob;
  const y0 = -top + 2 * r + 2 + bob;
  const y1 = y0 + r * 0.8;
  const hem = sit ? -Hh * 0.12 : -6;
  const fx = facing * r * 0.18;

  const body = `M ${-Wd * 0.22} ${y0} C ${-Wd * 0.45} ${y0} ${-Wd * 0.5} ${y1 - 4} ${-Wd * 0.5} ${y1 + 6} L ${-Wd * (sit ? 0.48 : 0.44)} ${hem} Q 0 ${hem + 4} ${Wd * (sit ? 0.48 : 0.44)} ${hem} L ${Wd * 0.5} ${y1 + 6} C ${Wd * 0.5} ${y1 - 4} ${Wd * 0.45} ${y0} ${Wd * 0.22} ${y0} Z`;

  const step = Math.sin(phase) * Wd * 0.14;
  const shoulderX = facing * Wd * 0.4;
  const armLen = Hh * 0.3;

  // ذراع التحية / التسليم
  const waveAngle = (-90 - 60 * wave + Math.sin(phase * 2) * 12 * wave) * (Math.PI / 180);
  const reachAngle = (10 - 70 * hand) * (Math.PI / 180);
  const armAngle = wave > 0 ? waveAngle : reachAngle;
  const ax = shoulderX + facing * Math.cos(armAngle) * armLen * (wave > 0 ? 1 : 0.9);
  const ay = y1 + Math.sin(armAngle) * armLen * (wave > 0 ? 1 : -0.2) + (wave > 0 ? 0 : armLen * 0.55);

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      {glow > 0 ? <ellipse cx={0} cy={-top * 0.55} rx={Wd * 1.6} ry={top * 0.75} fill="url(#glowGold)" opacity={glow} /> : null}
      {/* ظل أرضي */}
      <ellipse cx={0} cy={0} rx={Wd * (sit ? 0.95 : 0.6)} ry={Hh * 0.03} fill="#000" opacity={0.28} />
      {/* القدمان */}
      {!sit ? (
        <>
          <ellipse cx={-Wd * 0.13 + step} cy={-3} rx={Wd * 0.12} ry={4} fill="#3A2A20" />
          <ellipse cx={Wd * 0.13 - step} cy={-3} rx={Wd * 0.12} ry={4} fill="#3A2A20" />
        </>
      ) : (
        <ellipse cx={facing * Wd * 0.22} cy={-Hh * 0.075} rx={Wd * 0.78} ry={Hh * 0.085} fill="url(#thobeG)" />
      )}
      {/* الجسد */}
      <path d={body} fill="url(#thobeG)" />
      <path d={body} fill="url(#shadeG)" />
      {/* طيّات القماش */}
      {[-0.18, 0.06, 0.24].map((k, i) => (
        <path
          key={i}
          d={`M ${Wd * k} ${y1 + 10} Q ${Wd * (k + 0.03)} ${(y1 + hem) / 2} ${Wd * (k - 0.02)} ${hem - 4}`}
          stroke={C.thobeShade}
          strokeWidth={1.4}
          fill="none"
          opacity={0.45}
        />
      ))}
      {/* إضاءة حافّة ذهبية من جهة الضوء */}
      <path d={body} fill="none" stroke={rimSide > 0 ? "url(#rimG)" : "url(#rimGL)"} strokeWidth={3} opacity={rim} />
      {sp.bisht ? (
        <>
          <path
            d={`M ${-Wd * 0.24} ${y0} C ${-Wd * 0.6} ${y0} ${-Wd * 0.64} ${y1} ${-Wd * 0.64} ${y1 + 10} L ${-Wd * 0.6} ${hem - 2} L ${-Wd * 0.14} ${hem - 2} L ${-Wd * 0.09} ${y0 + 6} Z`}
            fill="url(#bishtG)"
          />
          <path
            d={`M ${Wd * 0.24} ${y0} C ${Wd * 0.6} ${y0} ${Wd * 0.64} ${y1} ${Wd * 0.64} ${y1 + 10} L ${Wd * 0.6} ${hem - 2} L ${Wd * 0.14} ${hem - 2} L ${Wd * 0.09} ${y0 + 6} Z`}
            fill="url(#bishtG)"
          />
          <path d={`M ${-Wd * 0.09} ${y0 + 6} L ${-Wd * 0.14} ${hem - 2}`} stroke={C.gold} strokeWidth={2.2} />
          <path d={`M ${Wd * 0.09} ${y0 + 6} L ${Wd * 0.14} ${hem - 2}`} stroke={C.gold} strokeWidth={2.2} />
        </>
      ) : null}
      {/* خط الذراع الساكنة */}
      <path
        d={`M ${-shoulderX} ${y1 + 2} Q ${-shoulderX * 1.08} ${y1 + armLen * 0.6} ${-shoulderX * 0.9} ${y1 + armLen}`}
        stroke={C.thobeShade}
        strokeWidth={2}
        fill="none"
        opacity={0.6}
      />
      {/* الذراع المتحركة */}
      {wave > 0 || hand > 0 ? (
        <>
          <path d={`M ${shoulderX} ${y1 + 3} L ${ax} ${ay}`} stroke={sp.bisht ? "#3A281B" : C.thobe} strokeWidth={Wd * 0.17} strokeLinecap="round" />
          <circle cx={ax} cy={ay} r={Wd * 0.085} fill="url(#skinG)" />
        </>
      ) : null}
      {holdTray ? (
        <g transform={`translate(${facing * Wd * 0.55} ${y1 + armLen * 0.55})`}>
          <path d={`M ${-facing * Wd * 0.2} ${-2} L ${facing * Wd * 0.05} ${-2}`} stroke={C.thobe} strokeWidth={Wd * 0.16} strokeLinecap="round" />
          <ellipse cx={facing * Wd * 0.2} cy={0} rx={Wd * 0.42} ry={4} fill="url(#goldG)" />
          {/* دلة وفناجين */}
          <path d={`M ${facing * Wd * 0.05} -2 l 4 -22 q 8 -8 16 0 l 4 22 z`} fill="url(#goldG)" />
          <path d={`M ${facing * Wd * 0.05 + 22} -16 q 12 -2 14 -10`} stroke={C.gold} strokeWidth={2.5} fill="none" />
          <rect x={facing * Wd * 0.32} y={-9} width={9} height={7} rx={2} fill={C.cream} />
          <rect x={facing * Wd * 0.45} y={-9} width={9} height={7} rx={2} fill={C.cream} />
        </g>
      ) : null}
      {/* الرأس */}
      <g transform={`rotate(${headNod} 0 ${headCy + r})`}>
        {sp.head !== "cap" ? (
          <path
            d={`M ${-r * 1.3} ${headCy - r * 0.2} Q 0 ${headCy - r * 1.55} ${r * 1.3} ${headCy - r * 0.2} L ${r * 1.7} ${y1 + r * 0.9} Q 0 ${y1 + r * 1.4} ${-r * 1.7} ${y1 + r * 0.9} Z`}
            fill={sp.head === "shemagh" ? C.shemagh : "#FAF7F0"}
          />
        ) : null}
        {sp.head === "shemagh" ? (
          <path
            d={`M ${-r * 1.3} ${headCy} L ${-r * 1.7} ${y1 + r * 0.9} M ${r * 1.3} ${headCy} L ${r * 1.7} ${y1 + r * 0.9}`}
            stroke="#F4E9E0"
            strokeWidth={1.4}
            strokeDasharray="3 4"
            opacity={0.8}
          />
        ) : null}
        <rect x={-r * 0.32} y={headCy + r * 0.7} width={r * 0.64} height={r * 0.55} fill={C.skinShade} />
        {sp.head === "cap" ? <ellipse cx={-facing * r * 0.78 + fx} cy={headCy + r * 0.1} rx={r * 0.16} ry={r * 0.24} fill={C.skinShade} /> : null}
        <ellipse cx={fx} cy={headCy + r * 0.05} rx={r * (sp.head === "cap" ? 0.95 : 0.8)} ry={r * 0.98} fill="url(#skinG)" />
        <path
          d={`M ${fx - facing * r * 0.85} ${headCy - r * 0.5} Q ${fx - facing * r * 0.35} ${headCy + r * 0.1} ${fx - facing * r * 0.7} ${headCy + r * 0.75} A ${r * 0.9} ${r * 0.98} 0 0 ${facing > 0 ? 1 : 0} ${fx - facing * r * 0.85} ${headCy - r * 0.5} Z`}
          fill="#5A3A26"
          opacity={0.22}
        />
        <ellipse cx={fx + facing * r * 0.45} cy={headCy - r * 0.1} rx={r * 0.18} ry={r * 0.32} fill="#F2CFA6" opacity={0.35} />
        {sp.beard ? (
          <path
            d={`M ${fx - r * 0.76} ${headCy + r * 0.33} L ${fx + r * 0.76} ${headCy + r * 0.33} A ${r * 0.8} ${r * 1.08} 0 0 1 ${fx - r * 0.76} ${headCy + r * 0.33} Z`}
            fill={C.beard}
            opacity={0.92}
          />
        ) : null}
        {sp.head === "cap" ? (
          <path
            d={`M ${-r * 0.98 + fx} ${headCy - r * 0.15} A ${r * 0.98} ${r * 0.98} 0 0 1 ${r * 0.98 + fx} ${headCy - r * 0.15} Z`}
            fill="#FFFFFF"
          />
        ) : (
          <>
            <path
              d={`M ${-r * 1.05} ${headCy - r * 0.15} Q 0 ${headCy - r * 1.45} ${r * 1.05} ${headCy - r * 0.15} Z`}
              fill={sp.head === "shemagh" ? C.shemagh : "#FFFFFF"}
            />
            <ellipse cx={0} cy={headCy - r * 0.62} rx={r * 0.98} ry={r * 0.26} fill="none" stroke="#111" strokeWidth={r * 0.18} />
          </>
        )}
      </g>
    </g>
  );
};

/** حامل المصحف (الرحل) مع مصحف مفتوح — منظر جانبي */
export const Rahl: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M -26 0 L 22 -40 M 26 0 L -22 -40" stroke={C.clayDark} strokeWidth={5} strokeLinecap="round" />
    <path d="M -30 -40 L 0 -34 L 30 -40 L 28 -46 L 0 -40 L -28 -46 Z" fill="url(#pageG)" stroke={C.gold} strokeWidth={1.5} />
    <path d="M -34 -38 L 0 -31 L 34 -38" stroke="#2C4A3A" strokeWidth={3} fill="none" />
  </g>
);

/** طالب من منظر علوي (لقطات الحلقة من الأعلى) */
export const TopStudent: React.FC<{
  x: number;
  y: number;
  angle: number; // اتجاه النظر بالراديان نحو المركز
  size?: number;
  kind?: "student" | "teacher";
  glow?: number;
  ring?: number;
}> = ({ x, y, angle, size = 34, kind = "student", glow = 0, ring = 0 }) => {
  const deg = (angle * 180) / Math.PI;
  return (
    <g transform={`translate(${x} ${y}) rotate(${deg + 90})`}>
      {glow > 0 ? <circle r={size * 2.4} fill="url(#glowGold)" opacity={glow} /> : null}
      {ring > 0 ? (
        <circle r={size * (1.2 + ring * 1.6)} fill="none" stroke={C.goldLight} strokeWidth={3} opacity={(1 - ring) * 0.8} />
      ) : null}
      <ellipse cx={0} cy={size * 0.35} rx={size * 1.15} ry={size * 0.6} fill={kind === "teacher" ? "url(#bishtG)" : "url(#thobeG)"} />
      <ellipse cx={0} cy={size * 0.9} rx={size * 0.9} ry={size * 0.45} fill="url(#thobeG)" opacity={0.85} />
      <circle cx={0} cy={0} r={size * 0.48} fill={kind === "teacher" ? "#FFFFFF" : "#FFFFFF"} />
      {kind === "teacher" ? (
        <circle cx={0} cy={0} r={size * 0.34} fill="none" stroke="#111" strokeWidth={size * 0.09} />
      ) : (
        <circle cx={0} cy={0} r={size * 0.48} fill="none" stroke="#DDD5C4" strokeWidth={1.5} />
      )}
      {/* مصحف أمامه */}
      <g transform={`translate(0 ${-size * 1.05})`}>
        <rect x={-size * 0.55} y={-size * 0.32} width={size * 1.1} height={size * 0.64} rx={2} fill="url(#pageG)" stroke={C.gold} strokeWidth={1.2} />
        <line x1={0} y1={-size * 0.32} x2={0} y2={size * 0.32} stroke={C.goldDeep} strokeWidth={1} />
      </g>
    </g>
  );
};

/** نجمة ثمانية (زخرفة إسلامية) */
export const Star8: React.FC<{ x: number; y: number; r: number; stroke?: string; fill?: string; sw?: number; rot?: number; opacity?: number }> = ({
  x,
  y,
  r,
  stroke = C.gold,
  fill = "none",
  sw = 2,
  rot = 0,
  opacity = 1,
}) => {
  const s = r * 0.7071;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={opacity}>
      <rect x={-s} y={-s} width={2 * s} height={2 * s} fill={fill} stroke={stroke} strokeWidth={sw} />
      <rect x={-s} y={-s} width={2 * s} height={2 * s} fill={fill} stroke={stroke} strokeWidth={sw} transform="rotate(45)" />
    </g>
  );
};
