import React from "react";
import {
  AbsoluteFill,
  Easing,
  getStaticFiles,
  interpolate,
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { C } from "./theme";

export const ease = Easing.bezier(0.45, 0, 0.25, 1);

/** قيمة متحركة ناعمة بين رقمين على طول مدة اللقطة */
export const useProgress = (start = 0, end?: number) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return interpolate(frame, [start, end ?? durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
};

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export type Cam = { s: number; x: number; y: number };

/** حركة كاميرا سينمائية ناعمة (Push-in / Pan / Tilt) */
export const Camera: React.FC<{
  from: Cam;
  to: Cam;
  children: React.ReactNode;
  length: number;
}> = ({ from, to, children, length }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [0, length], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.33, 0, 0.3, 1),
  });
  const s = lerp(from.s, to.s, t);
  const x = lerp(from.x, to.x, t);
  const y = lerp(from.y, to.y, t);
  return (
    <AbsoluteFill
      style={{
        transform: `translate(${x}px, ${y}px) scale(${s})`,
        transformOrigin: "50% 50%",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

const footageExists = (id: string) =>
  getStaticFiles().some((f) => f.name === `footage/${id}.mp4`);

/**
 * لقطة واحدة: تعرض المقطع الحقيقي إن وُجد في public/footage/<id>.mp4
 * وإلا تعرض المشهد المرسوم المتحرك (fallback).
 */
export const Shot: React.FC<{
  id: string;
  length: number;
  cam: { from: Cam; to: Cam };
  fadeIn?: number;
  children: React.ReactNode;
}> = ({ id, length, cam, fadeIn = 14, children }) => {
  const frame = useCurrentFrame();
  const opacity =
    fadeIn > 0
      ? interpolate(frame, [0, fadeIn], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : 1;
  const real = footageExists(id);
  return (
    <AbsoluteFill style={{ opacity, backgroundColor: C.night, overflow: "hidden" }}>
      <Camera from={cam.from} to={cam.to} length={length}>
        {real ? (
          <OffthreadVideo
            src={staticFile(`footage/${id}.mp4`)}
            muted
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          children
        )}
      </Camera>
      {real ? <Grade /> : null}
    </AbsoluteFill>
  );
};

/** تدريج لوني دافئ (ذهبي في الإضاءات، كحلي في الظلال) يوحّد اللقطات الحقيقية */
export const Grade: React.FC = () => (
  <>
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${C.navy} 0%, transparent 45%, ${C.goldDeep} 100%)`,
        mixBlendMode: "soft-light",
        opacity: 0.55,
      }}
    />
    <AbsoluteFill
      style={{ backgroundColor: C.gold, mixBlendMode: "overlay", opacity: 0.12 }}
    />
  </>
);

export const Vignette: React.FC<{ strength?: number }> = ({ strength = 0.75 }) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse 75% 70% at 50% 48%, transparent 55%, rgba(3,7,16,${strength}) 100%)`,
      pointerEvents: "none",
    }}
  />
);

/** حبيبات فيلمية خفيفة */
export const Grain: React.FC = () => {
  const frame = useCurrentFrame();
  const seed = frame % 12;
  return (
    <AbsoluteFill style={{ opacity: 0.07, mixBlendMode: "overlay", pointerEvents: "none" }}>
      <svg width="100%" height="100%">
        <filter id={`grain-${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={seed} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grain-${seed})`} />
      </svg>
    </AbsoluteFill>
  );
};

/** وهج ضوئي ذهبي يتحرك ببطء */
export const LightLeak: React.FC<{ x?: number; y?: number; opacity?: number }> = ({
  x = 78,
  y = 18,
  opacity = 0.35,
}) => {
  const frame = useCurrentFrame();
  const dx = Math.sin(frame / 90) * 6;
  const dy = Math.cos(frame / 120) * 4;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at ${x + dx}% ${y + dy}%, rgba(235,212,154,0.9) 0%, rgba(201,162,75,0.35) 18%, transparent 45%)`,
        mixBlendMode: "screen",
        opacity,
        pointerEvents: "none",
      }}
    />
  );
};

/** جزيئات غبار في أشعة الضوء */
export const Dust: React.FC<{ count?: number; area?: [number, number, number, number] }> = ({
  count = 40,
  area = [0, 0, 1920, 1080],
}) => {
  const frame = useCurrentFrame();
  const [ax, ay, aw, ah] = area;
  const dots = new Array(count).fill(0).map((_, i) => {
    const r1 = Math.sin(i * 12.9898) * 43758.5453;
    const r2 = Math.sin(i * 78.233) * 12345.678;
    const fx = r1 - Math.floor(r1);
    const fy = r2 - Math.floor(r2);
    const x = ax + ((fx * aw + frame * (0.15 + fx * 0.3)) % aw);
    const y = ay + ((fy * ah - frame * (0.08 + fy * 0.2) + ah * 10) % ah);
    const tw = 0.35 + 0.65 * Math.abs(Math.sin(frame / 25 + i));
    return <circle key={i} cx={x} cy={y} r={1 + fx * 2.2} fill={C.goldLight} opacity={tw * 0.6} />;
  });
  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "screen" }}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        {dots}
      </svg>
    </AbsoluteFill>
  );
};

/** حاوية SVG بحجم الإطار الكامل */
export const Stage: React.FC<{ children: React.ReactNode; bg?: string }> = ({ children, bg }) => (
  <AbsoluteFill style={{ backgroundColor: bg ?? C.night }}>
    <svg viewBox="0 0 1920 1080" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      {children}
    </svg>
  </AbsoluteFill>
);
