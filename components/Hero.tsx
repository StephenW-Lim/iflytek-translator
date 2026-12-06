import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section className="hero on-dark" id="top">
      <div className="hero-inner">
        <Reveal>
          <p className="eyebrow">Smart AI translation and recording</p>
          <h1>
            Every voice,
            <br />
            <span className="thin">understood.</span>
          </h1>
          <p className="hero-sub">
            iFLYTEK devices translate speech in real time, transcribe meetings
            automatically, and keep working offline. One compact tool for every
            conversation across borders.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-sage" href="#demo">
              Try the live demo
            </a>
            <a className="btn btn-ghost" href="#capabilities">
              Explore capabilities
            </a>
          </div>
          <div className="hero-meta">
            <div>
              <strong>60+</strong>
              languages online
            </div>
            <div>
              <strong>0.5s</strong>
              voice response
            </div>
            <div>
              <strong>98%</strong>
              transcription accuracy
            </div>
          </div>
        </Reveal>
        <Reveal className="hero-visual">
          <div className="frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/hero-device.jpg" alt="iFLYTEK AI translator device in matte black with a sage LED accent" />
          </div>
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-chip">
            <span className="pulse" aria-hidden="true" />
            Listening in two directions
          </div>
        </Reveal>
      </div>
    </section>
  );
}
