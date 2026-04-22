import { AbsoluteFill, Sequence } from "remotion";
import { Scene } from "./Scene";
import { SCENE_FRAMES, SCENES } from "./timeline";

export const SomaliaHistory: React.FC = () => {
  return (
    <AbsoluteFill>
      {SCENES.map((scene, i) => (
        <Sequence
          key={scene.id}
          from={i * SCENE_FRAMES}
          durationInFrames={SCENE_FRAMES}
        >
          <Scene scene={scene} index={i} total={SCENES.length} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
