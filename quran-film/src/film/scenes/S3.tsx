import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Defs, Figure, Rahl, TopStudent } from "../figures";
import { Dust, LightLeak, Stage } from "../fx";
import { MosqueInterior, OpenMushaf } from "../sets";
import { SCENES } from "../script";
import { SceneShots } from "../SceneKit";
import { C } from "../theme";
import { timePhrases } from "../timing";
import { KUFI } from "../fonts";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** 3أ: الطفل يقرأ أمام معلمه، والمعلم يصحح برفق */
const Recite: React.FC = () => {
  const f = useCurrentFrame();
  const nod = Math.max(0, Math.sin((f - 90) / 14)) * 7 * (f > 90 ? 1 : 0);
  const correct = interpolate(f, [60, 80, 120, 140], [0, 0.6, 0.6, 0], clamp);
  return (
    <AbsoluteFill>
      <Stage>
        <Defs />
        <g transform="translate(960 560) scale(1.5) translate(-960 -560)" filter="url(#dof2)">
          <MosqueInterior light={0.8} depth={5} carpetRows={false} />
        </g>
        <rect width={1920} height={1080} fill={C.navy} opacity={0.35} />
        <Figure x={640} y={940} kind="teacher" pose="sit" scale={2.4} facing={1} headNod={nod} hand={correct} />
        <Figure x={1270} y={950} kind="child" pose="sit" scale={2.2} facing={-1} headNod={6} />
        <Rahl x={1110} y={950} scale={1.6} />
        {/* حلقات صوت التلاوة */}
        {[0, 1, 2].map((k) => {
          const p = ((f + k * 22) % 66) / 66;
          return <path key={k} d={`M ${1180 - p * 120} ${620 - p * 40} q -30 40 0 80`} stroke={C.goldLight} strokeWidth={3} fill="none" opacity={(1 - p) * 0.55} />;
        })}
      </Stage>
      <LightLeak x={30} y={30} opacity={0.25} />
    </AbsoluteFill>
  );
};

/** 3ب: لقطة قريبة للمصحف — إصبع يتابع الآية والتكرار حتى الإتقان */
const Repeat: React.FC = () => {
  const f = useCurrentFrame();
  const cycle = (f % 80) / 80;
  const reps = Math.floor(f / 80);
  const lineHi = interpolate(cycle, [0.05, 0.85], [0, 1], clamp);
  const fingerX = 1460 - lineHi * 400;
  const glow = interpolate(f, [200, 240], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Stage bg="#1C150F">
        <Defs />
        <rect width={1920} height={1080} fill="#2A2018" />
        <circle cx={960} cy={480} r={900} fill="url(#glowGold)" opacity={0.35 + glow * 0.2} />
        <OpenMushaf x={1040} y={170} scale={1.08} highlight={5} lineHi={lineHi} />
        {/* الإصبع */}
        <g transform={`translate(${fingerX} ${170 + 1.08 * (92 + 5 * 44.17) + 18})`}>
          <path d="M 0 0 q -6 -40 6 -42 q 12 2 10 40 l 30 120 l -50 10 z" fill="url(#skinG)" />
          <ellipse cx={4} cy={-34} rx={7} ry={6} fill="#E8C6A3" />
        </g>
        {/* مؤشرات التكرار */}
        {[0, 1, 2].map((k) => (
          <circle key={k} cx={300 + k * 46} cy={960} r={12} fill={k <= reps ? C.gold : "none"} stroke={C.gold} strokeWidth={2} />
        ))}
      </Stage>
      <Dust count={30} area={[300, 100, 1300, 800]} />
    </AbsoluteFill>
  );
};

/** 3ج: الحلقة من الأعلى — طلاب يراجعون مثنى مثنى */
const Pairs: React.FC = () => {
  const f = useCurrentFrame();
  const n = 10;
  const cx = 960;
  const cy = 540;
  const R = 330;
  return (
    <Stage>
      <Defs />
      <rect width={1920} height={1080} fill={C.carpet} />
      {new Array(24).fill(0).map((_, i) => (
        <line key={i} x1={-100} x2={2020} y1={i * 52} y2={i * 52} stroke={C.carpetDark} strokeWidth={14} opacity={0.5} />
      ))}
      {new Array(24).fill(0).map((_, i) => (
        <line key={`g${i}`} x1={-100} x2={2020} y1={i * 52 + 22} y2={i * 52 + 22} stroke={C.gold} strokeWidth={1.5} opacity={0.25} />
      ))}
      <circle cx={cx} cy={cy} r={R + 120} fill="url(#glowGold)" opacity={0.25} />
      {new Array(n).fill(0).map((_, i) => {
        const a = (i / n) * Math.PI * 2 + Math.PI / 2;
        const pair = Math.floor(i / 2);
        const active = Math.floor(f / 40) % 5 === pair;
        return (
          <TopStudent
            key={i}
            x={cx + Math.cos(a) * R}
            y={cy + Math.sin(a) * R}
            angle={a + Math.PI}
            kind={i === 0 ? "teacher" : "student"}
            glow={active ? 0.6 : 0}
            size={i === 0 ? 40 : 34}
          />
        );
      })}
    </Stage>
  );
};

/** 3د: المعلم يشجّع الطالب بعد إتقانه */
const Encourage: React.FC = () => {
  const f = useCurrentFrame();
  const hand = interpolate(f, [30, 70], [0, 1], clamp);
  const glow = interpolate(f, [60, 120], [0, 0.8], clamp);
  return (
    <AbsoluteFill>
      <Stage>
        <Defs />
        <g transform="translate(960 560) scale(1.6) translate(-960 -560)" filter="url(#dof2)">
          <MosqueInterior light={1} depth={5} carpetRows={false} />
        </g>
        <rect width={1920} height={1080} fill={C.navy} opacity={0.3} />
        <Figure x={1180} y={1000} kind="child" pose="sit" scale={2.5} facing={-1} glow={glow} headNod={-4} />
        <Figure x={760} y={990} kind="teacher" pose="sit" scale={2.6} facing={1} hand={hand} headNod={5} />
      </Stage>
      <LightLeak x={55} y={35} opacity={0.4} />
      <Dust count={40} />
    </AbsoluteFill>
  );
};

const VIRTUES = ["الصبر", "الإتقان", "الانضباط", "التواضع", "الثقة"];

/** كلمات القيم تظهر متزامنة مع التعليق الصوتي */
const VirtueChips: React.FC = () => {
  const f = useCurrentFrame();
  const timed = timePhrases(SCENES[2].narration, SCENES[2].seconds);
  const out = interpolate(f, [timed[5].from, timed[5].from + 20], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 70, opacity: out }}>
      <div style={{ display: "flex", flexDirection: "row-reverse", gap: 28 }}>
        {VIRTUES.map((v, i) => {
          const start = timed[i].from + 6;
          const o = interpolate(f, [start, start + 14], [0, 1], clamp);
          const y = interpolate(f, [start, start + 18], [16, 0], clamp);
          const current = f >= start && f < timed[i].to;
          return (
            <div
              key={v}
              style={{
                fontFamily: KUFI,
                fontWeight: 500,
                fontSize: 44,
                color: current ? C.night : C.goldLight,
                background: current ? `linear-gradient(135deg, ${C.goldLight}, ${C.gold})` : "rgba(5,12,26,0.55)",
                border: `1.5px solid ${C.gold}`,
                borderRadius: 999,
                padding: "8px 34px 14px",
                opacity: o,
                transform: `translateY(${y}px)`,
                direction: "rtl",
                boxShadow: current ? "0 0 40px rgba(201,162,75,0.55)" : "none",
              }}
            >
              {v}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const S3: React.FC = () => (
  <>
    <SceneShots
      scene={SCENES[2]}
      defs={{
        s3a: { cam: { from: { s: 1.0, x: 0, y: 0 }, to: { s: 1.12, x: 60, y: -20 } }, render: () => <Recite /> },
        s3b: { cam: { from: { s: 1.15, x: 120, y: -40 }, to: { s: 1.3, x: 220, y: -60 } }, render: () => <Repeat /> },
        s3c: { cam: { from: { s: 1.0, x: 0, y: 0 }, to: { s: 1.15, x: 0, y: 0 } }, render: () => <Pairs /> },
        s3d: { cam: { from: { s: 1.1, x: 0, y: 0 }, to: { s: 1.22, x: -50, y: -30 } }, render: () => <Encourage /> },
      }}
    />
    <VirtueChips />
  </>
);
