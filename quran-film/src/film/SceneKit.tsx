import React from "react";
import { Sequence } from "remotion";
import { Cam, Shot } from "./fx";
import { Scene } from "./script";
import { sec } from "./theme";

export type ShotDef = {
  cam: { from: Cam; to: Cam };
  render: () => React.ReactNode;
};

const OVERLAP = 14; // تداخل ناعم بين اللقطات

/** يرتّب لقطات المشهد زمنيًا مع مزج ناعم بينها */
export const SceneShots: React.FC<{ scene: Scene; defs: Record<string, ShotDef> }> = ({ scene, defs }) => {
  let t = 0;
  return (
    <>
      {scene.shots.map((s, i) => {
        const from = sec(t);
        const len = sec(s.seconds);
        t += s.seconds;
        const def = defs[s.id];
        const isLast = i === scene.shots.length - 1;
        return (
          <Sequence key={s.id} from={from} durationInFrames={len + (isLast ? 0 : OVERLAP)} name={s.id}>
            <Shot id={s.id} length={len + OVERLAP} cam={def.cam} fadeIn={i === 0 ? 0 : OVERLAP}>
              {def.render()}
            </Shot>
          </Sequence>
        );
      })}
    </>
  );
};

export const still: Cam = { s: 1, x: 0, y: 0 };
