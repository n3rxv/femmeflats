"use client";
import { useState } from "react";

/* One track with two handles rather than two separate sliders, a filled band
   between them, and a ruler underneath so the figures have a scale to sit on.
   The numbers above are the real input — a 45,000 range at 500 steps gives
   roughly 3.8px per step, which is no way to land on a figure you already know. */

type Cfg = {
  min: number;
  max: number;
  step: number;
  format: (n: number) => string;
};

const MAJOR = 10000;
const MINOR = 2500;

export default function BudgetCard({
  cfg,
  value,
  onChange,
}: {
  cfg: Cfg;
  value: [number, number];
  onChange: (v: [number, number]) => void;
}) {
  const [lo, hi] = value;
  /* Held while typing so a half-entered "1" isn't clamped to the floor
     under the cursor. Committed on blur or Enter. */
  const [draft, setDraft] = useState<{ lo?: string; hi?: string }>({});

  const pct = (n: number) => ((n - cfg.min) / (cfg.max - cfg.min)) * 100;
  const snap = (n: number) => Math.round(n / cfg.step) * cfg.step;
  const clamp = (n: number) => Math.min(cfg.max, Math.max(cfg.min, snap(n)));

  /* Dragging or typing one past the other carries it along. */
  const setLow = (n: number) => onChange([n, Math.max(n, hi)]);
  const setHigh = (n: number) => onChange([Math.min(n, lo), n]);

  const commit = (which: "lo" | "hi") => {
    const raw = draft[which];
    setDraft((d) => ({ ...d, [which]: undefined }));
    if (raw === undefined) return;
    const n = Number(raw.replace(/[^\d]/g, ""));
    if (!Number.isFinite(n) || raw.trim() === "") return;
    (which === "lo" ? setLow : setHigh)(clamp(n));
  };

  const ticks: number[] = [];
  for (let n = cfg.min; n <= cfg.max; n += MINOR) ticks.push(n);
  const labels = ticks.filter((n) => (n - cfg.min) % MAJOR === 0);

  return (
    <div className="rf-budget">
      <div className="rf-budget-figures">
        <Figure
          label="Minimum"
          text={draft.lo ?? String(lo)}
          onText={(v) => setDraft((d) => ({ ...d, lo: v }))}
          onCommit={() => commit("lo")}
        />
        <span className="rf-budget-to">to</span>
        <Figure
          label="Maximum"
          text={draft.hi ?? String(hi)}
          onText={(v) => setDraft((d) => ({ ...d, hi: v }))}
          onCommit={() => commit("hi")}
        />
      </div>

      <div className="rf-slider">
        <div className="rf-slider-track" />
        <div
          className="rf-slider-fill"
          style={{ left: `${pct(lo)}%`, width: `${Math.max(0, pct(hi) - pct(lo))}%` }}
        />
        <input
          type="range" aria-label="Minimum budget"
          min={cfg.min} max={cfg.max} step={cfg.step} value={lo}
          onChange={(e) => setLow(Number(e.target.value))}
        />
        <input
          type="range" aria-label="Maximum budget"
          min={cfg.min} max={cfg.max} step={cfg.step} value={hi}
          onChange={(e) => setHigh(Number(e.target.value))}
        />
      </div>

      {/* The scale the figures sit on: minor ticks every 2,500, major every 10,000. */}
      <svg className="rf-ruler" viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true">
        {ticks.map((n) => {
          const major = (n - cfg.min) % MAJOR === 0;
          return (
            <line
              key={n}
              x1={pct(n)} x2={pct(n)} y1={0} y2={major ? 8 : 4.5}
              stroke={major ? "var(--sage-mid)" : "rgba(168,184,168,0.55)"}
              strokeWidth={major ? 0.55 : 0.3}
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </svg>

      <div className="rf-ruler-labels">
        {labels.map((n) => (
          <span key={n} style={{ left: `${pct(n)}%` }}>{compact(n)}</span>
        ))}
      </div>
    </div>
  );
}

function Figure({
  label,
  text,
  onText,
  onCommit,
}: {
  label: string;
  text: string;
  onText: (v: string) => void;
  onCommit: () => void;
}) {
  return (
    <label className="rf-figure">
      <span>{label}</span>
      <div className="rf-figure-box">
        <i>₹</i>
        <input
          inputMode="numeric"
          value={Number(text.replace(/[^\d]/g, "")).toLocaleString("en-IN")}
          onChange={(e) => onText(e.target.value)}
          onBlur={onCommit}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); onCommit(); (e.target as HTMLInputElement).blur(); } }}
        />
      </div>
    </label>
  );
}

const compact = (n: number) => (n >= 1000 ? `${n / 1000}k` : String(n));
