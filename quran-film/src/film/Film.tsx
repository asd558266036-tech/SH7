import React from "react";
import { AbsoluteFill, Audio, getStaticFiles, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import "./fonts";
import { Grain, LightSweep, Vignette } from "./fx";
import { SCENES, sceneStart } from "./script";
import { C, sec } from "./theme";
import { Subtitles } from "./Subtitles";
import { S1 } from "./scenes/S1";
import { S2 } from "./scenes/S2";
import { S3 } from "./scenes/S3";
import { S4 } from "./scenes/S4";
import { S5 } from "./scenes/S5";
import { S6 } from "./scenes/S6";
import { S7 } from "./scenes/S7";

const SCENE_COMPONENTS = [S1, S2, S3, S4, S5, S6, S7];

export type FilmProps = { showSubtitles: boolean; ambienceVolume: number };

const has = (name: string) => getStaticFiles().some((f) => f.name === name);

/** انتقال هادئ بين المشاهد (خفوت إلى الظلام ثم ظهور) */
const SceneFade: React.FC<{ children: React.ReactNode; first: boolean; last: boolean }> = ({ children, first, last }) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const inF = first ? 24 : 12;
  const o = Math.min(
    interpolate(f, [0, inF], [0, 1], { extrapolateRight: "clamp" }),
    last ? 1 : interpolate(f, [durationInFrames - 12, durationInFrames], [1, 0], { extrapolateLeft: "clamp" }),
  );
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

export const Film: React.FC<FilmProps> = ({ showSubtitles, ambienceVolume }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: C.night }}>
      {SCENES.map((scene, i) => {
        const Comp = SCENE_COMPONENTS[i];
        const from = sec(sceneStart(i));
        const dur = sec(scene.seconds);
        const vo = `audio/vo-${scene.id}.mp3`;
        const amb = `audio/amb-${scene.id}.mp3`;
        return (
          <Sequence key={scene.id} from={from} durationInFrames={dur} name={`${i + 1}. ${scene.title}`}>
            <SceneFade first={i === 0} last={i === SCENES.length - 1}>
              <AbsoluteFill style={{ filter: "contrast(1.06) saturate(1.08)" }}>
                <Comp />
              </AbsoluteFill>
              {i > 0 ? <LightSweep at={2} /> : null}
              <Vignette />
              <Grain />
              {showSubtitles ? <Subtitles phrases={scene.narration} seconds={scene.seconds} /> : null}
            </SceneFade>
            {/* التعليق الصوتي لكل مشهد: public/audio/vo-s1.mp3 ... */}
            {has(vo) ? (
              <Sequence from={sec(0.6)} name="تعليق صوتي">
                <Audio src={staticFile(vo)} />
              </Sequence>
            ) : null}
            {/* أصوات البيئة فقط (بدون موسيقى): public/audio/amb-s1.mp3 ... */}
            {has(amb) ? <Audio src={staticFile(amb)} volume={ambienceVolume} /> : null}
          </Sequence>
        );
      })}
      {/* أو ملف تعليق واحد للفيلم كاملًا */}
      {has("audio/voiceover.mp3") ? <Audio src={staticFile("audio/voiceover.mp3")} /> : null}
    </AbsoluteFill>
  );
};
