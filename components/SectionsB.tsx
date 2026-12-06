import Reveal from "./Reveal";

const studyCards = [
  {
    num: "01",
    title: "Scan and define",
    body: "Glide the dictionary pen across any printed line and see definitions, pronunciation, and usage appear instantly.",
  },
  {
    num: "02",
    title: "Lecture transcription",
    body: "Record classes in the original language and review a clean, time stamped transcript with speaker markers.",
  },
  {
    num: "03",
    title: "Pronunciation coach",
    body: "Compare your speech against native models and get precise feedback on tone and rhythm.",
  },
  {
    num: "04",
    title: "Vocabulary that sticks",
    body: "Every scanned word feeds a personal deck that resurfaces terms right before you forget them.",
  },
];

const steps = [
  {
    title: "Speak naturally",
    body: "No app to unlock, no phrase to memorize. Press, speak, release, in your own language.",
  },
  {
    title: "The device listens both ways",
    body: "Directional microphones track whoever is talking and cancel the room around them.",
  },
  {
    title: "Hear and read the reply",
    body: "The translation plays aloud in under half a second, with the text on screen for confirmation.",
  },
];

export function Students() {
  return (
    <section className="light section-pad" id="study">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">For students and academics</p>
          <h2 className="section-title">A study partner that keeps up.</h2>
          <p className="section-lede">
            From first year language courses to field research abroad, one pen
            and one recorder replace three separate tools.
          </p>
        </Reveal>
      </div>
      <div className="wrap hscroll-wrap">
        <div className="hscroll">
          <Reveal className="hcard">
            <p className="hcard-num">Dictionary pen</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/dictionary-pen.jpg"
              alt="Macro view of the dictionary pen scanning a printed page"
              style={{ borderRadius: 14, marginTop: 16 }}
            />
            <h3>Scan and define</h3>
            <p>{studyCards[0].body}</p>
          </Reveal>
          {studyCards.slice(1).map((c) => (
            <Reveal className="hcard" key={c.num}>
              <p className="hcard-num">{c.num}</p>
              <h3 style={{ marginTop: 24 }}>{c.title}</h3>
              <p>{c.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Steps() {
  return (
    <section className="on-dark section-pad" id="how">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">How it works</p>
          <h2 className="section-title">Three seconds from sentence to sentence.</h2>
        </Reveal>
        <div className="steps">
          {steps.map((s, i) => (
            <Reveal className="step" key={s.title}>
              <span className="step-node" aria-hidden="true">
                {i + 1}
              </span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
