import Reveal from "./Reveal";

const stats = [
  { value: "60+", label: "languages and dialects online" },
  { value: "16", label: "offline language packs built in" },
  { value: "0.5s", label: "average voice response time" },
  { value: "10h", label: "continuous recording per charge" },
];

const iconProps = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function Stats() {
  return (
    <section className="stats on-dark" aria-label="Key figures">
      <div className="stats-row">
        {stats.map((s, i) => (
          <Reveal className="stat" key={s.value}>
            <b>{s.value}</b>
            <span>
              {String(i + 1).padStart(2, "0")} / {s.label}
            </span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Capabilities() {
  return (
    <section className="light section-pad" id="capabilities">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Capabilities</p>
          <h2 className="section-title">Engineered for the way conversations actually happen.</h2>
          <p className="section-lede">
            Speech recognition, machine translation, and noise reduction tuned
            together, so the person in front of you hears meaning, not machinery.
          </p>
        </Reveal>
        <div className="bento">
          <Reveal className="tile tile-a">
            <div className="tile-icon" aria-hidden="true">
              <svg {...iconProps}>
                <path d="M12 2a4 4 0 0 1 4 4v6a4 4 0 0 1-8 0V6a4 4 0 0 1 4-4z" />
                <path d="M5 11a7 7 0 0 0 14 0" />
                <path d="M12 18v4" />
              </svg>
            </div>
            <h3>Two way voice, zero friction</h3>
            <p>
              Hold the button, speak, release. The reply plays in the other
              language in half a second, with the same natural cadence you used.
            </p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/material-detail.jpg" alt="Macro detail of the matte black body and frosted glass surface" />
          </Reveal>
          <Reveal className="tile tile-b">
            <div className="tile-icon" aria-hidden="true">
              <svg {...iconProps}>
                <path d="M3 12h4l3-8 4 16 3-8h4" />
              </svg>
            </div>
            <h3>Noise canceling that finds the voice</h3>
            <p>
              Multi microphone arrays isolate the speaker in crowds, terminals,
              and conference halls, so transcription stays clean where phones fail.
            </p>
          </Reveal>
          <Reveal className="tile tile-c">
            <div className="tile-icon" aria-hidden="true">
              <svg {...iconProps}>
                <path d="M12 3v10" />
                <path d="M12 13a4 4 0 1 0 4 4" />
                <path d="M12 13a4 4 0 0 1-4 4" />
                <circle cx="12" cy="20" r="1" />
              </svg>
            </div>
            <h3>Offline when it matters</h3>
            <p>
              Core language pairs run fully on device, no signal required.
            </p>
          </Reveal>
          <Reveal className="tile tile-d">
            <div className="tile-icon" aria-hidden="true">
              <svg {...iconProps}>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M7 15h6M7 11h10" />
              </svg>
            </div>
            <h3>Meeting transcription</h3>
            <p>
              Records, separates speakers, and delivers a searchable text summary
              after the room empties.
            </p>
          </Reveal>
          <Reveal className="tile tile-e">
            <div className="tile-icon" aria-hidden="true">
              <svg {...iconProps}>
                <path d="M4 5h16v12H4z" />
                <path d="M8 21h8" />
              </svg>
            </div>
            <h3>Photo translation</h3>
            <p>
              Point the camera at a menu or sign and read it in your language.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const businessPoints = [
  {
    title: "Negotiation grade accuracy",
    body: "Domain tuned models keep numbers, terms, and tone intact when the deal depends on them.",
  },
  {
    title: "Minutes without a note taker",
    body: "Speaker separated transcripts and summaries arrive the moment the meeting ends.",
  },
  {
    title: "Private by design",
    body: "Sensitive conversations can stay on device with offline packs and local storage.",
  },
];

export function Business() {
  return (
    <section className="on-dark section-pad" id="business">
      <div className="wrap split">
        <Reveal className="split-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/business-meeting.jpg" alt="Professionals passing a compact translator across a boardroom table" />
        </Reveal>
        <Reveal>
          <p className="eyebrow">For international business</p>
          <h2 className="section-title">Walk into any room, in any market.</h2>
          <p className="section-lede">
            Trade shows, due diligence calls, supplier visits. The device sits on
            the table and quietly keeps both sides of the conversation accurate.
          </p>
          <ul className="check-list">
            {businessPoints.map((p) => (
              <li key={p.title}>
                <span className="check-dot" aria-hidden="true">
                  <svg {...iconProps} width={12} height={12}>
                    <path d="M4 12l5 5L20 6" />
                  </svg>
                </span>
                <span>
                  <b>{p.title}</b>
                  <span>{p.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function Travel() {
  return (
    <section className="immersive on-dark" id="travel">
      <div className="immersive-bg" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/traveler.jpg" alt="" />
      </div>
      <Reveal className="immersive-card">
        <div>
          <p className="eyebrow">For global travelers</p>
          <h2>Arrive fluent.</h2>
          <p>
            Stations, markets, clinics, and kitchens. Ask directions, order
            dinner, and read signs with instant voice and photo translation,
            online or far off the grid.
          </p>
          <div className="immersive-tags">
            <span className="tag">Voice translation</span>
            <span className="tag">Photo translation</span>
            <span className="tag">Offline packs</span>
            <span className="tag">11 day standby</span>
          </div>
        </div>
        <div>
          <ul className="check-list">
            <li>
              <span className="check-dot" aria-hidden="true">
                <svg {...iconProps} width={12} height={12}>
                  <path d="M4 12l5 5L20 6" />
                </svg>
              </span>
              <span>
                <b>Survives the journey</b>
                <span>Compact aluminum body that fits a jacket pocket.</span>
              </span>
            </li>
            <li>
              <span className="check-dot" aria-hidden="true">
                <svg {...iconProps} width={12} height={12}>
                  <path d="M4 12l5 5L20 6" />
                </svg>
              </span>
              <span>
                <b>No roaming panic</b>
                <span>Offline pairs cover the essentials in 16 languages.</span>
              </span>
            </li>
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
