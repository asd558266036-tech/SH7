import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C } from "./theme";
import { SERIF } from "./fonts";
import { Phrase, timePhrases } from "./timing";

/** نص التعليق الصوتي على الشاشة (عربي فصيح، من اليمين إلى اليسار) */
export const Subtitles: React.FC<{ phrases: Phrase[]; seconds: number }> = ({ phrases, seconds }) => {
  const f = useCurrentFrame();
  const timed = timePhrases(phrases, seconds);
  const cur = timed.find((t) => f >= t.from && f < t.to);
  if (!cur) return null;
  const o = interpolate(f, [cur.from, cur.from + 10, cur.to - 8, cur.to], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const blur = interpolate(f, [cur.from, cur.from + 10], [6, 0], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 78 }}>
      <div
        style={{
          fontFamily: SERIF,
          fontSize: 54,
          lineHeight: 1.5,
          color: C.cream,
          direction: "rtl",
          textAlign: "center",
          maxWidth: 1500,
          opacity: o,
          filter: `blur(${blur}px)`,
          padding: "6px 40px 14px",
          background: "radial-gradient(ellipse at center, rgba(5,12,26,0.55) 0%, rgba(5,12,26,0) 72%)",
          textShadow: "0 2px 14px rgba(0,0,0,0.85)",
        }}
      >
        {cur.text}
      </div>
    </AbsoluteFill>
  );
};
