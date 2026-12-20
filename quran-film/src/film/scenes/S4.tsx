import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Defs, Figure, Star8 } from "../figures";
import { LightLeak, Stage } from "../fx";
import { Majlis, MosqueSkyline, NajdiHouses, Palm, Sky, Sun } from "../sets";
import { SCENES } from "../script";
import { SceneShots } from "../SceneKit";
import { C, sec } from "../theme";
import { KUFI } from "../fonts";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** مقطع 1: يخرج من المسجد ويحمل صينية القهوة لوالده — برّ الوالدين */
const Home: React.FC<{ f: number }> = ({ f }) => {
  const childX = interpolate(f, [0, 200], [420, 1260], clamp);
  return (
    <g>
      <Sky t={0.78} id="homeSky" />
      <Sun x={1600} y={200} r={44} intensity={0.7} />
      <g filter="url(#dof1)"><MosqueSkyline x={160} y={900} scale={0.7} color="#D2B286" windows={0.2} rim={0.9} /></g>
      {/* بيت بواجهة مقطوعة يظهر داخله */}
      <g transform="translate(1000 900)">
        <rect x={0} y={-460} width={900} height={460} fill="#A9794C" />
        <rect x={40} y={-400} width={820} height={400} fill="#3B3040" />
        <rect x={40} y={-110} width={820} height={110} fill="#6B2228" />
        <circle cx={600} cy={-260} r={260} fill="url(#glowGold)" opacity={0.5} />
        {new Array(24).fill(0).map((_, k) => (
          <path key={k} d={`M ${k * 38 + 4} -460 l 13 -24 l 13 24 z`} fill="#A9794C" />
        ))}
        <Star8 x={450} y={-330} r={30} stroke={C.gold} sw={2} opacity={0.4} />
      </g>
      <Figure x={1640} y={890} kind="father" pose="sit" scale={1.5} facing={-1} headNod={interpolate(f, [210, 240], [0, 8], clamp)} />
      <rect x={-200} y={900} width={2320} height={240} fill="#CDAE82" />
      <Figure x={childX} y={childX > 1040 ? 893 : 915} kind="child" scale={1.45} facing={1} pose={f < 200 ? "walk" : "stand"} phase={f / 4.5} holdTray />
    </g>
  );
};

/** مقطع 2: يستمع إلى توجيهات والده باحترام */
const Listen: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Majlis dusk={0.7} warm={0.7} />
    <Figure x={700} y={850} kind="father" pose="sit" scale={2.1} facing={1} hand={0.4 + Math.sin(f / 18) * 0.15} headNod={3} />
    <Figure x={1230} y={860} kind="child" pose="sit" scale={1.9} facing={-1} headNod={8 + Math.sin(f / 30) * 3} />
    <g transform="translate(960 800)">
      <ellipse rx={70} ry={12} fill="url(#goldG)" />
      <rect x={-30} y={-22} width={14} height={14} rx={3} fill={C.cream} />
      <rect x={10} y={-22} width={14} height={14} rx={3} fill={C.cream} />
    </g>
  </g>
);

/** مقطع 3: في المدرسة يساعد زميلًا سقطت كتبه */
const School: React.FC<{ f: number }> = ({ f }) => {
  const pick = interpolate(f, [40, 110], [0, 1], clamp);
  return (
    <g>
      <Sky t={0.85} id="schoolSky" />
      <g transform="translate(260 880)">
        <rect x={0} y={-520} width={1400} height={520} fill="#E3D3B3" />
        <rect x={0} y={-540} width={1400} height={30} fill="#C9B48E" />
        {new Array(7).fill(0).map((_, i) => (
          <g key={i}>
            <rect x={70 + i * 190} y={-440} width={110} height={130} fill="#8FB3CF" />
            <rect x={70 + i * 190} y={-250} width={110} height={130} fill="#8FB3CF" />
            <rect x={70 + i * 190} y={-440} width={110} height={130} fill="none" stroke="#FFF" strokeWidth={6} />
            <rect x={70 + i * 190} y={-250} width={110} height={130} fill="none" stroke="#FFF" strokeWidth={6} />
          </g>
        ))}
        <rect x={610} y={-150} width={180} height={150} fill="#2F5A46" />
        {/* مظلة المدخل وظلال الواجهة */}
        <path d="M 560 -170 L 840 -170 L 870 -150 L 530 -150 Z" fill="#B9A27A" />
        <rect x={0} y={-520} width={1400} height={520} fill="url(#shadeG)" />
        <rect x={0} y={-24} width={1400} height={24} fill="#000" opacity={0.12} />
        {new Array(7).fill(0).map((_, i) => (
          <rect key={`s${i}`} x={70 + i * 190} y={-440} width={110} height={40} fill="#FFFFFF" opacity={0.18} />
        ))}
      </g>
      <g filter="url(#dof1)">
        <Palm x={1750} y={900} s={1.4} />
        <rect x={1640} y={820} width={10} height={80} fill="#6A5A48" />
      </g>
      <Palm x={120} y={890} s={1.1} />
      <rect x={-200} y={880} width={2320} height={260} fill="#BDB3A3" />
      <Figure x={1080} y={950} kind="student" scale={1.55} facing={-1} headNod={10} />
      <Figure x={820} y={955} kind="child" scale={1.5} facing={1} hand={pick} headNod={interpolate(pick, [0, 0.5, 1], [20, 10, 0])} />
      {/* الكتب */}
      {[0, 1, 2].map((k) => {
        const bx = interpolate(pick, [0, 1], [930 + k * 40, 990]);
        const by = interpolate(pick, [0, 1], [945, 860 - k * 14]);
        return <rect key={k} x={bx} y={by} width={46} height={12} rx={2} fill={["#2F5A46", "#8E3B2F", "#264A7A"][k]} transform={`rotate(${(1 - pick) * (k * 25 - 20)} ${bx + 23} ${by + 6})`} />;
      })}
    </g>
  );
};

/** مقطع 4: في الحي — يحافظ على نظافة المكان ويخدم الآخرين */
const Street: React.FC<{ f: number }> = ({ f }) => {
  const drop = interpolate(f, [70, 110], [0, 1], clamp);
  return (
    <g>
      <Sky t={interpolate(f, [0, 420], [0.75, 0.5], clamp)} id="streetSky" />
      <Sun x={1500} y={interpolate(f, [0, 420], [300, 560], clamp)} r={52} />
      <g filter="url(#dof1)"><NajdiHouses x={-60} y={900} count={7} seed={11} light={0.3} /></g>
      <rect x={-200} y={900} width={2320} height={240} fill="#CDAE82" />
      {/* حاوية نظافة */}
      <g transform="translate(1180 930)">
        <rect x={-34} y={-90} width={68} height={90} rx={6} fill="#2F5A46" />
        <rect x={-40} y={-98} width={80} height={12} rx={4} fill="#244636" />
      </g>
      <g transform={`translate(${interpolate(drop, [0, 1], [1110, 1180])} ${interpolate(drop, [0, 0.6, 1], [800, 760, 830])})`} opacity={1 - interpolate(drop, [0.9, 1], [0, 1], clamp)}>
        <rect x={-10} y={-8} width={20} height={16} rx={3} fill="#E8E2D2" />
      </g>
      <Figure x={1040} y={935} kind="child" scale={1.5} facing={1} hand={0.7 - drop * 0.5} />
      <Figure x={700} y={930} kind="father" scale={1.3} facing={1} opacity={0.85} pose="walk" phase={f / 6} />
      <Palm x={1700} y={905} s={1.2} />
    </g>
  );
};

const PANELS = [Home, Listen, School, Street];

const Panel: React.FC<{ index: number }> = ({ index }) => {
  const f = useCurrentFrame();
  const P = PANELS[index];
  return (
    <AbsoluteFill>
      <Stage>
        <Defs />
        <P f={f} />
      </Stage>
      <LightLeak x={index % 2 ? 20 : 80} y={20} opacity={0.3} />
    </AbsoluteFill>
  );
};

/** عناوين أماكن الأثر — مرتبطة بلقطات المشهد (بالثواني من بدايته) */
const LABELS = [
  { text: "في المنزل · برّ الوالدين", from: 4.3, to: 13.6 },
  { text: "في المدرسة · حسن التعامل", from: 14.3, to: 20.6 },
  { text: "في المجتمع · نفع الآخرين", from: 21.4, to: 33.8 },
];

const Labels: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      {LABELS.map((l) => {
        const from = sec(l.from);
        const to = sec(l.to);
        const o = interpolate(f, [from, from + 16, to - 10, to], [0, 1, 1, 0], clamp);
        const x = interpolate(f, [from, from + 24], [-30, 0], clamp);
        return (
          <div
            key={l.text}
            style={{
              position: "absolute",
              top: 80,
              right: 110,
              opacity: o,
              transform: `translateX(${-x}px)`,
              fontFamily: KUFI,
              fontWeight: 500,
              fontSize: 40,
              color: C.cream,
              direction: "rtl",
              display: "flex",
              alignItems: "center",
              gap: 20,
              textShadow: "0 3px 20px rgba(0,0,0,0.6)",
            }}
          >
            <div style={{ width: 6, height: 54, background: C.gold, borderRadius: 3 }} />
            {l.text}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export const S4: React.FC = () => (
  <>
    <SceneShots
      scene={SCENES[3]}
      defs={{
        s4a: { cam: { from: { s: 1.08, x: 140, y: 0 }, to: { s: 1.08, x: -140, y: 0 } }, render: () => <Panel index={0} /> },
        s4b: { cam: { from: { s: 1.0, x: 0, y: 0 }, to: { s: 1.08, x: 0, y: -14 } }, render: () => <Panel index={1} /> },
        s4c: { cam: { from: { s: 1.1, x: 120, y: 0 }, to: { s: 1.18, x: -40, y: -20 } }, render: () => <Panel index={2} /> },
        s4d: { cam: { from: { s: 1.12, x: -80, y: 0 }, to: { s: 1.02, x: 60, y: 0 } }, render: () => <Panel index={3} /> },
      }}
    />
    <Labels />
  </>
);
