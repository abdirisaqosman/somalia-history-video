import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { Scene as SceneData } from "./timeline";

type Props = {
  scene: SceneData;
  index: number;
  total: number;
};

const ease = Easing.bezier(0.16, 1, 0.3, 1);

export const Scene: React.FC<Props> = ({ scene, index, total }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, fps * 0.8], [0, 1], {
    extrapolateRight: "clamp",
    easing: ease,
  });
  const titleY = interpolate(frame, [0, fps * 0.8], [24, 0], {
    extrapolateRight: "clamp",
    easing: ease,
  });

  const bodyOpacity = interpolate(
    frame,
    [fps * 0.6, fps * 1.6],
    [0, 1],
    { extrapolateRight: "clamp", easing: ease },
  );
  const bodyY = interpolate(frame, [fps * 0.6, fps * 1.6], [20, 0], {
    extrapolateRight: "clamp",
    easing: ease,
  });

  const outOpacity = interpolate(
    frame,
    [durationInFrames - fps * 0.8, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", easing: ease },
  );

  const imgScale = interpolate(
    frame,
    [0, durationInFrames],
    [1.05, 1.18],
    { easing: Easing.linear },
  );

  const progress = (index + frame / durationInFrames) / total;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0a0e14",
        fontFamily:
          '"Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
        color: "#f4f1ea",
      }}
    >
      {scene.image ? (
        <AbsoluteFill style={{ opacity: 0.35, transform: `scale(${imgScale})` }}>
          <Img
            src={staticFile(scene.image)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </AbsoluteFill>
      ) : (
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(1200px 800px at 30% 20%, rgba(198,140,64,0.18), transparent 60%), radial-gradient(900px 700px at 80% 90%, rgba(66,150,160,0.18), transparent 60%)",
          }}
        />
      )}

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(10,14,20,0.55) 0%, rgba(10,14,20,0.85) 100%)",
        }}
      />

      <AbsoluteFill
        style={{
          opacity: outOpacity,
          padding: "72px 96px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#c68c40",
            fontWeight: 600,
          }}
        >
          <span>Somalia / Somali</span>
          <span>
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>

        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <div
            style={{
              fontSize: 26,
              color: "#9aa7b4",
              letterSpacing: 4,
              textTransform: "uppercase",
            }}
          >
            {scene.era} · {scene.dateEn} · {scene.dateTr}
          </div>

          <div style={{ display: "flex", gap: 48 }}>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontSize: 18,
                  color: "#c68c40",
                  letterSpacing: 3,
                  textTransform: "uppercase",
                  marginBottom: 12,
                }}
              >
                English
              </div>
              <h1
                style={{
                  fontSize: 72,
                  lineHeight: 1.05,
                  margin: 0,
                  fontWeight: 800,
                }}
              >
                {scene.titleEn}
              </h1>
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontSize: 18,
                  color: "#c68c40",
                  letterSpacing: 3,
                  textTransform: "uppercase",
                  marginBottom: 12,
                }}
              >
                Türkçe
              </div>
              <h1
                style={{
                  fontSize: 72,
                  lineHeight: 1.05,
                  margin: 0,
                  fontWeight: 800,
                }}
              >
                {scene.titleTr}
              </h1>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: 48,
              opacity: bodyOpacity,
              transform: `translateY(${bodyY}px)`,
              marginTop: 16,
            }}
          >
            <p
              style={{
                flex: 1,
                fontSize: 28,
                lineHeight: 1.5,
                margin: 0,
                color: "#e6e2d8",
              }}
            >
              {scene.bodyEn}
            </p>
            <p
              style={{
                flex: 1,
                fontSize: 28,
                lineHeight: 1.5,
                margin: 0,
                color: "#e6e2d8",
              }}
            >
              {scene.bodyTr}
            </p>
          </div>
        </div>

        <div
          style={{
            height: 4,
            width: "100%",
            background: "rgba(255,255,255,0.1)",
            borderRadius: 2,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${progress * 100}%`,
              background: "#c68c40",
            }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
