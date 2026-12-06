"use client";

import { useEffect, useRef, useState } from "react";

const languages = ["English", "Chinese", "Japanese", "Spanish", "French", "German"];

const phrases: Record<string, Record<string, string>> = {
  English: {
    Chinese: "你好，很高兴见到你。",
    Japanese: "こんにちは、お会いできてうれしいです。",
    Spanish: "Hola, encantado de conocerte.",
    French: "Bonjour, ravi de vous rencontrer.",
    German: "Hallo, schön dich kennenzulernen.",
  },
  Chinese: {
    English: "Hello, nice to meet you.",
    Japanese: "こんにちは、お会いできてうれしいです。",
    Spanish: "Hola, encantado de conocerte.",
    French: "Bonjour, ravi de vous rencontrer.",
    German: "Hallo, schön dich kennenzulernen.",
  },
  Japanese: {
    English: "Hello, nice to meet you.",
    Chinese: "你好，很高兴见到你。",
    Spanish: "Hola, encantado de conocerte.",
    French: "Bonjour, ravi de vous rencontrer.",
    German: "Hallo, schön dich kennenzulernen.",
  },
  Spanish: {
    English: "Hello, nice to meet you.",
    Chinese: "你好，很高兴见到你。",
    Japanese: "こんにちは、お会いできてうれしいです。",
    French: "Bonjour, ravi de vous rencontrer.",
    German: "Hallo, schön dich kennenzulernen.",
  },
  French: {
    English: "Hello, nice to meet you.",
    Chinese: "你好，很高兴见到你。",
    Japanese: "こんにちは、お会いできてうれしいです。",
    Spanish: "Hola, encantado de conocerte.",
    German: "Hallo, schön dich kennenzulernen.",
  },
  German: {
    English: "Hello, nice to meet you.",
    Chinese: "你好，很高兴见到你。",
    Japanese: "こんにちは、お会いできてうれしいです。",
    Spanish: "Hola, encantado de conocerte.",
    French: "Bonjour, ravi de vous rencontrer.",
  },
};

export default function Demo() {
  const [from, setFrom] = useState("English");
  const [to, setTo] = useState("Chinese");
  const [input, setInput] = useState("Hello, nice to meet you.");
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState<"idle" | "listening" | "typing">("idle");
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, []);

  const translate = () => {
    if (status === "typing") return;
    setStatus("listening");
    const full = phrases[from]?.[to] ?? input;
    const fakeDelay = setTimeout(() => {
      setStatus("typing");
      let i = 0;
      setOutput("");
      timer.current = setInterval(() => {
        i += 1;
        setOutput(full.slice(0, i));
        if (i >= full.length) {
          if (timer.current) clearInterval(timer.current);
          setStatus("idle");
        }
      }, 34);
    }, 600);
    return () => clearTimeout(fakeDelay);
  };

  return (
    <div className="demo-shell">
      <div className="demo-head">
        <span className="status">
          <i aria-hidden="true" />
          {status === "typing"
            ? "Translating"
            : status === "listening"
              ? "Listening"
              : "Ready"}
        </span>
        <span style={{ fontSize: 13, color: "var(--text-dim)" }}>
          Illustrative preview of the on device experience
        </span>
      </div>
      <div className="demo-grid">
        <div className="demo-pane">
          <label htmlFor="demo-input">You say</label>
          <textarea
            id="demo-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type or speak a phrase"
          />
        </div>
        <div className="demo-pane">
          <label>They hear</label>
          <div className="demo-out" aria-live="polite">
            {output ? (
              <span className={status === "typing" ? "typing" : ""}>{output}</span>
            ) : (
              <span className="placeholder">Translation appears here.</span>
            )}
          </div>
        </div>
      </div>
      <div className="demo-controls">
        <select value={from} onChange={(e) => setFrom(e.target.value)} aria-label="Source language">
          {languages.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </select>
        <span style={{ color: "var(--text-dim)" }} aria-hidden="true">
          to
        </span>
        <select value={to} onChange={(e) => setTo(e.target.value)} aria-label="Target language">
          {languages
            .filter((l) => l !== from)
            .map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
        </select>
        <button className="btn btn-sage" onClick={translate} disabled={!input.trim()}>
          Translate
        </button>
      </div>
      <div className="demo-foot">
        Greeting phrases shown for demonstration. The device translates free
        speech across all listed language pairs.
      </div>
    </div>
  );
}
