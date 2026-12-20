import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Defs, Figure, Rahl, Star8 } from "../figures";
import { Dust, Haze, LightLeak, Stage } from "../fx";
import { MosqueInterior, MosqueSkyline, NajdiHouses, Palm, Sky, Sun } from "../sets";
import { SCENES } from "../script";
import { SceneShots } from "../SceneKit";
import { C } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** 2أ: يودّع والده عند باب البيت */
const Farewell: React.FC = () => {
  const f = useCurrentFrame();
  const childX = interpolate(f, [0, 90, 150, 240], [1180, 1000, 1000, 760], clamp);
  const walking = f < 90 || f > 150;
  const wave = interpolate(f, [95, 110, 140, 150], [0, 1, 1, 0], clamp);
  const fatherWave = interpolate(f, [100, 115, 200, 230], [0, 1, 1, 0.4], clamp);
  return (
    <Stage>
      <Defs />
      <Sky t={0.68} id="farewellSky" />
      <Sun x={300} y={260} r={50} intensity={0.8} />
      <NajdiHouses x={-200} y={900} count={6} seed={3} light={0.15} />
      {/* باب البيت المفتوح ودفء الداخل */}
      <g transform="translate(1260 900)">
        <rect x={-150} y={-420} width={420} height={420} fill="#A9794C" />
        {new Array(11).fill(0).map((_, k) => (
          <path key={k} d={`M ${-150 + k * 38 + 6} -420 l 13 -24 l 13 24 z`} fill="#A9794C" />
        ))}
        <rect x={-40} y={-260} width={150} height={260} fill={C.goldLight} />
        <circle cx={35} cy={-120} r={220} fill="url(#glowGold)" opacity={0.6} />
        <rect x={-40} y={-260} width={150} height={260} fill="none" stroke="#5A3A22" strokeWidth={14} />
        <Star8 x={35} y={-320} r={26} stroke={C.goldDeep} sw={3} />
      </g>
      <rect x={-100} y={900} width={2120} height={240} fill="#C9A77A" />
      <rect x={-100} y={900} width={2120} height={240} fill="#000" opacity={0.12} />
      <Figure x={1300} y={905} kind="father" scale={1.75} facing={-1} wave={fatherWave} phase={f / 6} />
      <Figure x={childX} y={915} kind="child" scale={1.75} facing={-1} pose={walking ? "walk" : "stand"} phase={f / 4.5} wave={wave} />
      <Palm x={260} y={905} s={1.1} sway={Math.sin(f / 40) * 3} />
    </Stage>
  );
};

/** 2ب: خطوات صغيرة نحو المسجد (تتبّع جانبي مع عمق ميدان) */
const Path: React.FC = () => {
  const f = useCurrentFrame();
  const bg = interpolate(f, [0, 240], [0, 220], clamp);
  const mid = interpolate(f, [0, 240], [0, 520], clamp);
  const fg = interpolate(f, [0, 240], [0, 1100], clamp);
  return (
    <AbsoluteFill>
      <Stage>
        <Defs />
        <Sky t={0.72} id="pathSky" />
        <Sun x={1500} y={240} r={46} intensity={0.75} />
        <g transform={`translate(${bg} 0)`} filter="url(#dof2)">
          <MosqueSkyline x={420} y={860} scale={0.62} color="#C8A577" windows={0.25} rim={0.9} />
        </g>
        <g transform={`translate(${mid} 0)`} filter="url(#dof1)">
          <NajdiHouses x={-900} y={900} count={9} seed={7} light={0.1} />
        </g>
        <rect x={-100} y={895} width={2120} height={260} fill="#CDAE82" />
        <path d="M -100 960 L 2020 960" stroke="#B48F60" strokeWidth={3} opacity={0.6} />
        <Figure x={1040} y={960} kind="child" scale={1.6} facing={-1} pose="walk" phase={f / 4.2} />
        <g transform={`translate(${fg} 0)`} opacity={0.9} filter="url(#dof2)">
          <Palm x={-300} y={1150} s={1.9} color="#16261A" />
          <Palm x={600} y={1180} s={2.1} color="#16261A" />
        </g>
      </Stage>
      <Haze y={70} opacity={0.5} />
      <LightLeak x={80} y={20} opacity={0.35} />
    </AbsoluteFill>
  );
};

/** 2ج: يدخل المسجد ويستقبله المعلم، والطلاب في حلقة منظّمة */
const Welcome: React.FC = () => {
  const f = useCurrentFrame();
  const childX = interpolate(f, [0, 120], [1500, 1130], clamp);
  const walking = f < 120;
  const greet = interpolate(f, [120, 150], [0, 1], clamp);
  const nod = interpolate(f, [130, 150, 170], [0, 8, 0], clamp);
  return (
    <AbsoluteFill>
      <Stage>
        <Defs />
        <MosqueInterior light={0.9} depth={6} />
        {/* حلقة في الخلفية */}
        <g filter="url(#dof1)">
        {[-3, -2, -1, 0, 1, 2, 3].map((i) => (
          <g key={i}>
            <Figure x={960 + i * 95} y={760 - Math.abs(i) * 14} kind="student" pose="sit" scale={0.62} facing={i < 0 ? 1 : -1} opacity={0.92} />
            <Rahl x={960 + i * 95 + (i < 0 ? 26 : -26)} y={760 - Math.abs(i) * 14} scale={0.5} />
          </g>
        ))}
        </g>
        <Figure x={820} y={990} kind="teacher" scale={1.85} facing={1} hand={greet * 0.7} headNod={nod} />
        <Figure x={childX} y={1000} kind="child" scale={1.7} facing={-1} pose={walking ? "walk" : "stand"} phase={f / 4.5} headNod={-nod * 0.5} />
      </Stage>
      <Dust count={50} area={[500, 100, 900, 800]} />
    </AbsoluteFill>
  );
};

export const S2: React.FC = () => (
  <SceneShots
    scene={SCENES[1]}
    defs={{
      s2a: { cam: { from: { s: 1.06, x: 40, y: 0 }, to: { s: 1.0, x: 0, y: 0 } }, render: () => <Farewell /> },
      s2b: { cam: { from: { s: 1.05, x: 0, y: 0 }, to: { s: 1.05, x: 0, y: 0 } }, render: () => <Path /> },
      s2c: { cam: { from: { s: 1.18, x: 0, y: -60 }, to: { s: 1.04, x: 0, y: 0 } }, render: () => <Welcome /> },
    }}
  />
);
