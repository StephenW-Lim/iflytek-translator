import Reveal from "./Reveal";
import Demo from "./Demo";

export function DemoSection() {
  return (
    <section className="light section-pad" id="demo">
      <div className="wrap">
        <Reveal style={{ textAlign: "center" }}>
          <p className="eyebrow">Live demo</p>
          <h2 className="section-title" style={{ marginInline: "auto" }}>
            Hear the difference yourself.
          </h2>
          <p className="section-lede" style={{ marginInline: "auto" }}>
            Pick a pair of languages and run a phrase through the interface the
            device presents in your hand.
          </p>
        </Reveal>
        <Reveal>
          <Demo />
        </Reveal>
      </div>
    </section>
  );
}

export function Voices() {
  return (
    <section className="light section-pad" id="voices" style={{ paddingTop: 0 }}>
      <div className="wrap editorial">
        <Reveal>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/journalist.jpg"
            alt="A journalist recording an interview with a compact AI recorder"
            style={{ borderRadius: 26 }}
          />
        </Reveal>
        <Reveal>
          <span className="quote-mark" aria-hidden="true">
            &ldquo;
          </span>
          <blockquote>
            <p>
              I interviewed a chef in Osaka, a mayor in Seville, and a dockworker
              in Genoa in one week. The transcript was waiting before my coffee
              was.
            </p>
          </blockquote>
          <p className="quote-attr">
            <b>Mara Ellison</b>, foreign correspondent, filing from four
            time zones a month
          </p>
        </Reveal>
      </div>
    </section>
  );
}

const specRows: { label: string; t: string; r: string; p: string }[] = [
  { label: "Two way voice translation", t: "Yes", r: "Yes", p: "No" },
  { label: "Offline language pairs", t: "16", r: "8", p: "6" },
  { label: "Noise canceling microphones", t: "4 mic array", r: "3 mic array", p: "No" },
  { label: "Meeting transcription", t: "Yes", r: "Yes", p: "No" },
  { label: "Photo translation", t: "Yes", r: "No", p: "No" },
  { label: "Scan to define printed text", t: "No", r: "No", p: "Yes" },
  { label: "Battery life", t: "10 hours talk", r: "10 hours record", p: "6 hours scan" },
];

export function Specs() {
  return (
    <section className="light section-pad" id="specs" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Compare the range</p>
          <h2 className="section-title">Three tools. One quiet skill.</h2>
        </Reveal>
        <Reveal className="spec-sheet" style={{ overflowX: "auto" }}>
          <div className="spec-row head" style={{ minWidth: 640 }}>
            <div>Capability</div>
            <div>Translator 4.0</div>
            <div>Recorder Pro</div>
            <div>Dictionary Pen</div>
          </div>
          {specRows.map((r) => (
            <div className="spec-row" style={{ minWidth: 640 }} key={r.label}>
              <div>{r.label}</div>
              <div className={r.t === "Yes" ? "yes" : r.t === "No" ? "no" : ""}>{r.t}</div>
              <div className={r.r === "Yes" ? "yes" : r.r === "No" ? "no" : ""}>{r.r}</div>
              <div className={r.p === "Yes" ? "yes" : r.p === "No" ? "no" : ""}>{r.p}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function Closing() {
  return (
    <section className="closing on-dark" id="closing">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">iFLYTEK smart devices</p>
          <h2>The world is already talking. Join in.</h2>
          <p>
            Choose the device that fits your next conversation, from the boardroom
            to the back of a night market.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-sage" href="#top">
              Compare the range
            </a>
            <a className="btn btn-ghost" href="#demo">
              Back to the demo
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  const cols = [
    { h: "Products", items: ["Translator 4.0", "Recorder Pro", "Dictionary Pen", "Accessories"] },
    { h: "Use cases", items: ["Business", "Travel", "Study", "Media"] },
    { h: "Support", items: ["Manuals", "Offline packs", "Warranty", "Contact"] },
  ];
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <a className="brand" href="#top">
            <span className="brand-dot" aria-hidden="true" />
            iFLYTEK
          </a>
          <p>
            Smart AI translation and recording devices for people who work, learn,
            and wander across languages.
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.h}>
            <h4>{c.h}</h4>
            <ul>
              {c.items.map((i) => (
                <li key={i}>
                  <a href="#closing">{i}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="wrap footer-base">
        <span>© 2026 iFLYTEK. Concept showcase.</span>
        <span>Matte black, built for every market.</span>
      </div>
    </footer>
  );
}
