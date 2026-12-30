import Actions from "../components/Actions";
import { ABOUT_FACTS, ABOUT_INTRO, ABOUT_PARAGRAPHS } from "../data/about";
import { EMAIL, LINKS } from "../data/links";
import { ikPortrait } from "../lib/imagekit";
import "../styles/pages.css";

// Framed on the driver rather than the whole kart: a 2080x2600 window of the
// 6000x4000 original, centred on the helmet. Lower x moves the frame left.
const portrait = ikPortrait("jumpy_whale_assets/mekarting.jpg", {
  region: { x: 1528, y: 400, width: 2080, height: 2600 },
});

export default function About() {
  return (
    <div className="jw-wrap jw-page jw-about">
      <div>
        <h1>About Me</h1>
        <p className="jw-intro">{ABOUT_INTRO}</p>
        {ABOUT_PARAGRAPHS.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <dl className="jw-facts">
          {ABOUT_FACTS.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <Actions
          actions={[
            { label: "My resume", href: LINKS.resume },
            { label: EMAIL, href: LINKS.email },
          ]}
        />
      </div>
      <img
        {...portrait}
        sizes="(min-width: 901px) 38vw, (max-width: 528px) 100vw, 480px"
        width={900}
        height={1125}
        alt="Arjun at the wheel of a kart, number 74, coming through a corner"
      />
    </div>
  );
}
