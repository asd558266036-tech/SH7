import React from "react";
import { AbsoluteFill, getStaticFiles, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Defs, Figure, Rahl, Star8 } from "../figures";
import { Dust, LightLeak, Stage } from "../fx";
import { MosqueInterior, OpenMushaf } from "../sets";
import { SCENES } from "../script";
import { SceneShots } from "../SceneKit";
import { C } from "../theme";
import { KUFI, SERIF } from "../fonts";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** 7أ: لقطة واسعة مهيبة لطلاب القرآن داخل المسجد */
const Hall: React.FC = () => {
  const rows = [
    { y: 640, s: 0.42, n: 13, gap: 70 },
    { y: 730, s: 0.55, n: 11, gap: 92 },
    { y: 850, s: 0.75, n: 9, gap: 125 },
    { y: 1010, s: 1.0, n: 7, gap: 170 },
  ];
  return (
    <AbsoluteFill>
      <Stage>
        <Defs />
        <MosqueInterior light={1} depth={7} />
        {rows.map((r, ri) =>
          new Array(r.n).fill(0).map((_, i) => {
            const x = 960 + (i - (r.n - 1) / 2) * r.gap;
            return (
              <g key={`${ri}-${i}`}>
                <Figure x={x} y={r.y} kind="student" pose="sit" scale={r.s} facing={i % 2 ? 1 : -1} />
                <Rahl x={x + (i % 2 ? 26 : -26) * r.s} y={r.y} scale={r.s * 0.6} />
              </g>
            );
          }),
        )}
      </Stage>
      <Dust count={60} area={[600, 0, 800, 800]} />
      <LightLeak x={50} y={30} opacity={0.35} />
    </AbsoluteFill>
  );
};

/** 7ب: طفل يغلق المصحف بخشوع بعد انتهاء المراجعة */
const Close: React.FC = () => {
  const f = useCurrentFrame();
  const close = interpolate(f, [100, 170], [0, 1], { ...clamp, easing: (t) => t * t * (3 - 2 * t) });
  return (
    <AbsoluteFill>
      <Stage bg="#1C150F">
        <Defs />
        <rect width={1920} height={1080} fill="#241B13" />
        <circle cx={960} cy={500} r={800} fill="url(#glowGold)" opacity={0.4} />
        <OpenMushaf x={960} y={190} scale={1.0} close={close} />
      </Stage>
      <Dust count={30} area={[400, 100, 1100, 700]} />
    </AbsoluteFill>
  );
};

/** شعار حلقات تاج الجلال: تاج فوق نجمة ثمانية (يُستبدل تلقائيًا بـ public/logo.png إن وُجد) */
const Emblem: React.FC<{ size: number; draw: number }> = ({ size, draw }) => {
  const hasLogo = getStaticFiles().some((f) => f.name === "logo.png");
  if (hasLogo) {
    return <Img src={staticFile("logo.png")} style={{ height: size, objectFit: "contain", opacity: draw }} />;
  }
  const len = 900;
  return (
    <svg width={size} height={size} viewBox="-120 -130 240 240">
      <Defs />
      <circle r={110} fill="url(#glowGold)" opacity={0.5 * draw} />
      <g strokeDasharray={len} strokeDashoffset={len * (1 - draw)}>
        <Star8 x={0} y={10} r={78} stroke="url(#goldG)" sw={4} />
        <Star8 x={0} y={10} r={56} stroke={C.goldLight} sw={1.5} rot={22.5} />
        <path d="M -42 -6 L -46 -58 L -22 -34 L 0 -70 L 22 -34 L 46 -58 L 42 -6 Z" fill="none" stroke="url(#goldG)" strokeWidth={4} strokeLinejoin="round" />
      </g>
      <g opacity={draw}>
        <circle cx={0} cy={-74} r={5} fill={C.goldLight} />
        <circle cx={-48} cy={-62} r={4} fill={C.goldLight} />
        <circle cx={48} cy={-62} r={4} fill={C.goldLight} />
        <rect x={-42} y={-10} width={84} height={6} rx={3} fill={C.gold} />
        {/* مصحف صغير داخل النجمة */}
        <path d="M -26 40 L 0 46 L 26 40 L 26 14 L 0 20 L -26 14 Z" fill="none" stroke={C.goldLight} strokeWidth={2.5} />
        <line x1={0} y1={20} x2={0} y2={46} stroke={C.goldLight} strokeWidth={2} />
      </g>
    </svg>
  );
};

/** 7ج: الشاشة الختامية — خلفية كحلية بتفاصيل ذهبية */
const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  const tagO = interpolate(f, [10, 40, 150, 175], [0, 1, 1, 0.0], clamp);
  const tagY = interpolate(f, [10, 50], [20, 0], clamp);
  const logoDraw = interpolate(f, [150, 210], [0, 1], clamp);
  const nameO = interpolate(f, [185, 215], [0, 1], clamp);
  const mottoO = interpolate(f, [215, 245], [0, 1], clamp);
  const fadeOut = interpolate(f, [282, 300], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: C.navy, opacity: fadeOut }}>
      <AbsoluteFill>
        <svg viewBox="0 0 1920 1080" width="100%" height="100%">
          <defs>
            <radialGradient id="endBg" cx="0.5" cy="0.45" r="0.7">
              <stop offset="0" stopColor="#173463" />
              <stop offset="1" stopColor={C.night} />
            </radialGradient>
          </defs>
          <rect width={1920} height={1080} fill="url(#endBg)" />
          {new Array(9).fill(0).map((_, i) =>
            new Array(5).fill(0).map((__, j) => (
              <Star8 key={`${i}-${j}`} x={i * 240} y={j * 240 + (i % 2) * 120} r={70} stroke={C.gold} sw={1} opacity={0.07} rot={f / 20} />
            )),
          )}
          <rect x={60} y={60} width={1800} height={960} fill="none" stroke={C.gold} strokeWidth={1.5} opacity={0.35} />
          <rect x={76} y={76} width={1768} height={928} fill="none" stroke={C.gold} strokeWidth={0.8} opacity={0.25} />
        </svg>
      </AbsoluteFill>
      {/* النص الختامي */}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: tagO }}>
        <div
          style={{
            fontFamily: SERIF,
            fontWeight: 700,
            fontSize: 92,
            color: C.goldLight,
            direction: "rtl",
            textAlign: "center",
            lineHeight: 1.6,
            transform: `translateY(${tagY}px)`,
            textShadow: "0 0 40px rgba(201,162,75,0.35)",
          }}
        >
          ازرع القرآن في قلب ابنك...
          <br />
          تحصد أثره في حياته.
        </div>
      </AbsoluteFill>
      {/* الشعار والاسم والشعار اللفظي */}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 10 }}>
        <Emblem size={300} draw={logoDraw} />
        <div style={{ fontFamily: KUFI, fontWeight: 700, fontSize: 84, color: C.cream, direction: "rtl", opacity: nameO, marginTop: -10 }}>
          حلقات تاج الجلال
        </div>
        <div style={{ width: 420 * nameO, height: 2, background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)`, margin: "6px 0 14px" }} />
        <div style={{ fontFamily: SERIF, fontSize: 46, color: C.goldLight, direction: "rtl", opacity: mottoO }}>
          نحو جيل يتلو القرآن، ويتخلّق بأخلاقه، ويعمل به.
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const S7: React.FC = () => (
  <SceneShots
    scene={SCENES[6]}
    defs={{
      s7a: { cam: { from: { s: 1.0, x: 0, y: 30 }, to: { s: 1.1, x: 0, y: 0 } }, render: () => <Hall /> },
      s7b: { cam: { from: { s: 1.2, x: 0, y: -40 }, to: { s: 1.08, x: 0, y: 0 } }, render: () => <Close /> },
      s7c: { cam: { from: { s: 1.0, x: 0, y: 0 }, to: { s: 1.0, x: 0, y: 0 } }, render: () => <EndCard /> },
    }}
  />
);
