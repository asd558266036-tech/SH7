import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Defs, Figure, Rahl, Star8, TopStudent } from "../figures";
import { Dust, LightLeak, Stage } from "../fx";
import { MosqueInterior } from "../sets";
import { SCENES } from "../script";
import { SceneShots } from "../SceneKit";
import { C } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** 5أ: رفقة صالحة — خيوط ذهبية تربط الطلاب في الحلقة، وفرحة بإتمام سورة */
const Constellation: React.FC = () => {
  const f = useCurrentFrame();
  const n = 11;
  const cx = 960;
  const cy = 540;
  const R = 350;
  const pts = new Array(n).fill(0).map((_, i) => {
    const a = (i / n) * Math.PI * 2 + Math.PI / 2;
    return { a, x: cx + Math.cos(a) * R, y: cy + Math.sin(a) * R };
  });
  const finisher = 6;
  const celebrate = interpolate(f, [230, 260], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Stage bg={C.carpetDark}>
        <Defs />
        <rect width={1920} height={1080} fill={C.carpetDark} />
        {new Array(12).fill(0).map((_, i) => (
          <circle key={i} cx={cx} cy={cy} r={80 + i * 90} fill="none" stroke={C.gold} strokeWidth={1} opacity={0.1} />
        ))}
        <Star8 x={cx} y={cy} r={120} stroke={C.gold} sw={2} opacity={0.5} rot={f / 8} />
        <Star8 x={cx} y={cy} r={80} stroke={C.goldLight} sw={1.5} opacity={0.4} rot={-f / 10} />
        {/* خيوط الأخوّة */}
        {pts.map((p, i) => {
          const q = pts[(i + 1) % n];
          const start = 20 + i * 14;
          const k = interpolate(f, [start, start + 30], [0, 1], clamp);
          return <line key={`l${i}`} x1={p.x} y1={p.y} x2={p.x + (q.x - p.x) * k} y2={p.y + (q.y - p.y) * k} stroke={C.goldLight} strokeWidth={2.5} opacity={0.7} />;
        })}
        {pts.map((p, i) => {
          const start = 190 + i * 6;
          const k = interpolate(f, [start, start + 40], [0, 1], clamp);
          return <line key={`c${i}`} x1={p.x} y1={p.y} x2={p.x + (cx - p.x) * k} y2={p.y + (cy - p.y) * k} stroke={C.gold} strokeWidth={1.5} opacity={0.35} />;
        })}
        {pts.map((p, i) => (
          <TopStudent
            key={i}
            x={p.x}
            y={p.y}
            angle={p.a + Math.PI}
            kind={i === 0 ? "teacher" : "student"}
            size={i === 0 ? 40 : 34}
            glow={i === finisher ? celebrate * 0.9 : 0.12}
            ring={i !== finisher && celebrate > 0 ? ((f - 260 + i * 5) % 50) / 50 : 0}
          />
        ))}
      </Stage>
      <Dust count={40} />
    </AbsoluteFill>
  );
};

/** 5ب: الزملاء يشجّعون صاحبهم، والمعلم يشاركهم لحظة النجاح */
const Celebrate: React.FC = () => {
  const f = useCurrentFrame();
  const cheer = interpolate(f, [30, 60], [0, 1], clamp);
  const glow = interpolate(f, [0, 60], [0.3, 1], clamp);
  const seats = [-2, -1, 1, 2];
  return (
    <AbsoluteFill>
      <Stage>
        <Defs />
        <g transform="translate(960 540) scale(1.35) translate(-960 -540)" filter="url(#dof2)">
          <MosqueInterior light={1} depth={5} carpetRows={false} />
        </g>
        <rect width={1920} height={1080} fill={C.navy} opacity={0.32} />
        {seats.map((i) => (
          <Figure
            key={i}
            x={960 + i * 260}
            y={960 - Math.abs(i) * 30}
            kind="student"
            pose="sit"
            scale={1.6 - Math.abs(i) * 0.12}
            facing={i < 0 ? 1 : -1}
            hand={cheer * (0.6 + 0.2 * Math.sin(f / 9 + i))}
            headNod={-6 * (i < 0 ? -1 : 1)}
          />
        ))}
        <Figure x={960} y={990} kind="child" pose="sit" scale={1.9} facing={1} glow={glow} headNod={-6} />
        <Rahl x={1080} y={990} scale={1.3} />
        <Figure x={960} y={720} kind="teacher" scale={1.1} facing={1} hand={cheer * 0.8} headNod={6} opacity={0.95} />
        {/* شرر ذهبي صاعد */}
        {new Array(26).fill(0).map((_, i) => {
          const p = ((f * (0.6 + (i % 5) * 0.12) + i * 37) % 160) / 160;
          const x = 960 + Math.sin(i * 7.3) * 220 + Math.sin(f / 20 + i) * 16;
          const y = 900 - p * 520;
          return <circle key={i} cx={x} cy={y} r={2 + (i % 3)} fill={C.goldLight} opacity={(1 - p) * cheer * 0.85} />;
        })}
      </Stage>
      <LightLeak x={50} y={22} opacity={0.45} />
    </AbsoluteFill>
  );
};

export const S5: React.FC = () => (
  <SceneShots
    scene={SCENES[4]}
    defs={{
      s5a: { cam: { from: { s: 0.98, x: 0, y: 0 }, to: { s: 1.18, x: 0, y: 0 } }, render: () => <Constellation /> },
      s5b: { cam: { from: { s: 1.12, x: 0, y: -40 }, to: { s: 1.0, x: 0, y: 0 } }, render: () => <Celebrate /> },
    }}
  />
);
