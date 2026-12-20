import React from "react";
import { Composition, Folder } from "remotion";
import { Film, FilmProps } from "./film/Film";
import { TOTAL_SECONDS, SCENES } from "./film/script";
import { FPS, sec } from "./film/theme";
import { S1 } from "./film/scenes/S1";
import { S2 } from "./film/scenes/S2";
import { S3 } from "./film/scenes/S3";
import { S4 } from "./film/scenes/S4";
import { S5 } from "./film/scenes/S5";
import { S6 } from "./film/scenes/S6";
import { S7 } from "./film/scenes/S7";
import "./film/fonts";

const defaults: FilmProps = { showSubtitles: true, ambienceVolume: 0.35 };
const sceneComps = [S1, S2, S3, S4, S5, S6, S7];

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="QuranMakesMan"
        component={Film}
        durationInFrames={sec(TOTAL_SECONDS)}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={defaults}
      />
      <Folder name="Scenes">
        {SCENES.map((s, i) => (
          <Composition key={s.id} id={`Scene-${i + 1}`} component={sceneComps[i]} durationInFrames={sec(s.seconds)} fps={FPS} width={1920} height={1080} />
        ))}
      </Folder>
    </>
  );
};
