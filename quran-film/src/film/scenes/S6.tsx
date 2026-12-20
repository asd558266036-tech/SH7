import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Defs, Figure, Rahl } from "../figures";
import { Dust, Haze, LightLeak, Stage } from "../fx";
import { MosqueInterior, MosqueSkyline, NajdiHouses, Palm, Rays, Sky, Sun } from "../sets";
import { SCENES } from "../script";
import { SceneShots } from "../SceneKit";
import { C } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** 6أ: انتقال زمني — تمرّ الأيام والسنوات ويكبر الطفل ليصبح شابًا */
const Years: React.FC = () => {
  const f = useCurrentFrame();
  const days = interpolate(f, [0, 300], [0, 4.5], clamp); // دورات يوم سريعة
  const dayT = days % 1;
  const sunA = Math.PI * (1 - dayT);
  const sunX = 960 + Math.cos(sunA) * 900;
  const sunY = 900 - Math.sin(sunA) * 620;
  const skyT = f < 300 ? 0.35 + Math.sin(dayT * Math.PI) * 0.55 : interpolate(f, [300, 360], [0.6, 0.62], clamp);
  const grow = interpolate(f, [30, 290], [0, 1], clamp);
  const isYouth = grow > 0.62;
  const flash = interpolate(grow, [0.55, 0.62, 0.7], [0, 0.6, 0], clamp);
  const H = isYouth ? interpolate(grow, [0.62, 1], [176, 192]) : interpolate(grow, [0, 0.62], [150, 172]);
  return (
    <AbsoluteFill>
      <Stage>
        <Defs />
        <Sky t={skyT} id="yearsSky" />
        <Sun x={f < 300 ? sunX : 1300} y={f < 300 ? sunY : 420} r={48} intensity={f < 300 ? Math.sin(dayT * Math.PI) : 1} />
        <MosqueSkyline x={960} y={930} scale={0.75} color="#1A2742" windows={0.4} rim={0.7} />
        <NajdiHouses x={-60} y={960} count={3} seed={4} light={0.2} />
        <NajdiHouses x={1400} y={960} count={3} seed={8} light={0.2} />
        <Palm x={430} y={965} s={0.9 + grow * 0.25} color="#162518" />
        <rect x={-100} y={955} width={2120} height={200} fill="#B99A70" />
        <Figure x={960} y={1010} kind={isYouth ? "youth" : "child"} heightOverride={H} scale={2.1} facing={1} hand={0.5} glow={0.25 + flash} />
        {/* المصحف في يده */}
        <rect x={960 + 2.1 * 30} y={1010 - 2.1 * H * 0.47} width={34} height={44} rx={4} fill="#1E3A2C" stroke={C.gold} strokeWidth={2} />
      </Stage>
      <AbsoluteFill style={{ backgroundColor: C.goldLight, opacity: flash, mixBlendMode: "screen" }} />
      <Haze y={82} opacity={0.55} />
      <LightLeak x={70} y={30} opacity={0.35} />
    </AbsoluteFill>
  );
};

/** 6ب: الشاب يعلّم طفلًا أصغر منه بعض الآيات — الأثر يمتد */
const Teach: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Stage>
        <Defs />
        <g transform="translate(960 540) scale(1.45) translate(-960 -540)" filter="url(#dof2)">
          <MosqueInterior light={1} depth={5} carpetRows={false} />
        </g>
        <rect width={1920} height={1080} fill={C.navy} opacity={0.28} />
        <Rays x={1500} y={-100} count={7} spread={30} rot={120} len={1500} opacity={0.4} />
        <Figure x={760} y={980} kind="youth" pose="sit" scale={2.35} facing={1} hand={0.45 + Math.sin(f / 22) * 0.12} headNod={8} />
        <Figure x={1250} y={985} kind="small" pose="sit" scale={2.3} facing={-1} headNod={6} glow={interpolate(f, [100, 300], [0, 0.6], clamp)} />
        <Rahl x={1060} y={985} scale={1.7} />
      </Stage>
      <Dust count={45} area={[900, 0, 900, 900]} />
    </AbsoluteFill>
  );
};

export const S6: React.FC = () => (
  <SceneShots
    scene={SCENES[5]}
    defs={{
      s6a: { cam: { from: { s: 1.0, x: 0, y: 0 }, to: { s: 1.14, x: 0, y: -40 } }, render: () => <Years /> },
      s6b: { cam: { from: { s: 1.15, x: -60, y: -20 }, to: { s: 1.02, x: 0, y: 0 } }, render: () => <Teach /> },
    }}
  />
);
