import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Defs, Figure } from "../figures";
import { Dust, Haze, LightLeak, Stage } from "../fx";
import { Clock, Majlis, MosqueSkyline, NajdiHouses, Palm, Rays, Sky, Sun } from "../sets";
import { SCENES } from "../script";
import { SceneShots } from "../SceneKit";
import { C } from "../theme";
import { SERIF } from "../fonts";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** اللقطة 1أ: طفل في المجلس منشغل بالهاتف، والضوء الطبيعي يخفت */
const Room: React.FC = () => {
  const f = useCurrentFrame();
  const dusk = interpolate(f, [0, 270], [0.65, 0.08], clamp);
  const pulse = 0.85 + Math.sin(f / 7) * 0.08 + (f % 45 < 4 ? 0.25 : 0);
  return (
    <Stage>
      <Defs />
      <Majlis dusk={dusk} warm={0.25} />
      <Clock x={1480} y={300} r={70} minutes={600 + f * 0.6} />
      <Figure x={1080} y={830} kind="child" pose="sit" scale={2.05} facing={-1} headNod={10} hand={0.35} />
      {/* الهاتف وتوهجه الأزرق */}
      <circle cx={1010} cy={640} r={260} fill="url(#glowBlue)" opacity={pulse * 0.75} />
      <rect x={990} y={655} width={30} height={50} rx={6} fill="#BFE0FF" transform="rotate(-20 1005 680)" />
      {/* ظلام يزداد مع مرور الوقت */}
      <rect x={0} y={0} width={1920} height={1080} fill={C.night} opacity={interpolate(f, [0, 270], [0.15, 0.5], clamp)} />
      <circle cx={1010} cy={640} r={180} fill="url(#glowBlue)" opacity={pulse * 0.5} style={{ mixBlendMode: "screen" }} />
    </Stage>
  );
};

/** اللقطة 1ب: الساعة تتسارع — الوقت يمضي دون استثمار */
const Time: React.FC = () => {
  const f = useCurrentFrame();
  const minutes = 600 + Math.pow(f, 1.9) * 0.35;
  return (
    <Stage bg="#1A1622">
      <Defs />
      <rect width={1920} height={1080} fill="#211B2A" />
      <circle cx={420} cy={980} r={700} fill="url(#glowBlue)" opacity={0.45 + Math.sin(f / 5) * 0.05} />
      <Clock x={960} y={540} r={330} minutes={minutes} />
      <circle cx={960} cy={540} r={420} fill="none" stroke={C.gold} strokeWidth={2} opacity={0.25} />
      {/* أثر حركة عقرب الدقائق */}
      <circle cx={960} cy={540} r={250} fill="none" stroke={C.navy} strokeWidth={6} opacity={interpolate(f, [60, 210], [0, 0.18], clamp)} strokeDasharray="6 30" />
    </Stage>
  );
};

/** اللقطة 1ج: شروق الشمس ينعكس على مسجد جميل + عنوان الفيلم */
const Dawn: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, 270], [0.28, 0.62], clamp);
  const sunY = interpolate(f, [0, 270], [880, 560], clamp);
  const titleO = interpolate(f, [110, 150, 245, 275], [0, 1, 1, 0], clamp);
  const titleY = interpolate(f, [110, 160], [18, 0], clamp);
  const spacing = interpolate(f, [110, 270], [2, 10], clamp);
  return (
    <AbsoluteFill>
      <Stage>
        <Defs />
        <Sky t={t} id="dawnSky" />
        <Sun x={1240} y={sunY} r={64} />
        <Rays x={1240} y={sunY} count={11} spread={150} rot={-90} len={1500} opacity={interpolate(f, [0, 270], [0.1, 0.45], clamp)} />
        <MosqueSkyline x={960} y={960} scale={0.95} color="#14213B" windows={interpolate(f, [0, 270], [0.9, 0.35], clamp)} rim={t + 0.2} />
        <NajdiHouses x={-80} y={1000} count={3} seed={2} light={0.3} />
        <NajdiHouses x={1430} y={1000} count={3} seed={5} light={0.3} />
        <Palm x={360} y={1010} s={1.25} sway={Math.sin(f / 40) * 3} color="#13241A" />
        <Palm x={1620} y={1015} s={1.1} sway={Math.sin(f / 45 + 1) * 3} color="#13241A" />
        <rect x={-100} y={995} width={2120} height={120} fill="#0E1626" />
      </Stage>
      <Haze y={80} opacity={0.7} />
      <Dust count={36} area={[700, 300, 1100, 700]} />
      <LightLeak x={64} y={58} opacity={0.3} />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 150, opacity: titleO }}>
        <div
          style={{
            fontFamily: SERIF,
            fontWeight: 700,
            fontSize: 124,
            color: C.goldLight,
            direction: "rtl",
            letterSpacing: spacing * 0.2,
            transform: `translateY(${titleY}px)`,
            clipPath: `inset(-20% -5% -20% ${interpolate(f, [110, 175], [105, -5], clamp)}%)`,
            textShadow: "0 6px 40px rgba(0,0,0,0.55), 0 0 30px rgba(201,162,75,0.35)",
          }}
        >
          القرآن يصنع الإنسان
        </div>
        <div style={{ width: 360, height: 2, marginTop: 18, background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)` }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const S1: React.FC = () => (
  <SceneShots
    scene={SCENES[0]}
    defs={{
      s1a: { cam: { from: { s: 1.04, x: 0, y: 0 }, to: { s: 1.18, x: -40, y: -30 } }, render: () => <Room /> },
      s1b: { cam: { from: { s: 1.0, x: 0, y: 0 }, to: { s: 1.12, x: 0, y: 0 } }, render: () => <Time /> },
      s1c: { cam: { from: { s: 1.12, x: 0, y: 40 }, to: { s: 1.0, x: 0, y: 0 } }, render: () => <Dawn /> },
    }}
  />
);
