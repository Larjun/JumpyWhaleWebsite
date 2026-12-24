import type { PanelDef } from "../data/panels";
import Actions from "./Actions";

/**
 * One full-width home page panel. On wide screens the copy sits on empty track
 * inside the photo; on small screens it sits below. The crop and text position
 * for each photo live in styles/home.css, keyed by the panel id.
 */
export default function Panel({ panel }: { panel: PanelDef }) {
  const { id, headline, body, photo, tone, actions } = panel;
  const isHero = id === "hero";
  const Heading = isHero ? "h1" : "h2";

  return (
    <section className={`jw-panel jw-panel--${id} jw-panel--${tone}`}>
      <img
        src={photo.src}
        srcSet={photo.srcSet}
        // Small screens crop the photo to 4:3, so it renders wider than the screen.
        sizes="(max-width: 700px) 134vw, 100vw"
        width={1920}
        height={1080}
        alt={photo.alt}
        loading={isHero ? "eager" : "lazy"}
        fetchPriority={isHero ? "high" : undefined}
      />
      <div className="jw-panel-text">
        <Heading>{headline}</Heading>
        {body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <Actions actions={actions} />
      </div>
    </section>
  );
}
