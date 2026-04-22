import { Player } from "@remotion/player";
import { useMemo } from "react";
import { SomaliaHistory } from "./video/SomaliaHistory";
import { FPS, SCENES, SCENE_FRAMES, TOTAL_FRAMES } from "./video/timeline";
import "./App.css";

export default function App() {
  const compositionWidth = 1920;
  const compositionHeight = 1080;

  const chapters = useMemo(
    () =>
      SCENES.map((s, i) => ({
        ...s,
        fromSec: (i * SCENE_FRAMES) / FPS,
      })),
    [],
  );

  return (
    <div className="page">
      <header className="hero">
        <div className="tag">Somali Tarihi · Somalia History</div>
        <h1>
          From the Land of Punt to the Federal Republic
          <br />
          <span className="tr">Punt Diyarı'ndan Federal Cumhuriyet'e</span>
        </h1>
        <p className="sub">
          A two-minute, bilingual (English / Türkçe) animated timeline of Somali history —
          rendered with Remotion.
        </p>
      </header>

      <div className="player-wrap">
        <Player
          component={SomaliaHistory}
          durationInFrames={TOTAL_FRAMES}
          compositionWidth={compositionWidth}
          compositionHeight={compositionHeight}
          fps={FPS}
          controls
          loop
          style={{ width: "100%", aspectRatio: "16 / 9", borderRadius: 16 }}
        />
      </div>

      <section className="chapters">
        <h2>Chapters · Bölümler</h2>
        <ol>
          {chapters.map((c) => (
            <li key={c.id}>
              <span className="time">
                {String(Math.floor(c.fromSec / 60)).padStart(1, "0")}:
                {String(Math.floor(c.fromSec % 60)).padStart(2, "0")}
              </span>
              <div className="meta">
                <div className="era">
                  {c.era} · {c.dateEn} · {c.dateTr}
                </div>
                <div className="titles">
                  <strong>{c.titleEn}</strong>
                  <span className="sep">/</span>
                  <strong>{c.titleTr}</strong>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <footer>
        <p>
          Built with Vite + React + Remotion. Deployable to Cloudflare Pages.
        </p>
      </footer>
    </div>
  );
}
