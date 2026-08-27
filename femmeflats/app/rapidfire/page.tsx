"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import MapBackdrop from "../components/MapBackdrop";
import { INTENT, QUESTIONS, WORK, TAG_PRIORITY, MAX_DEALBREAKERS, type Question } from "./data";
import {
  ACCOUNT, DETAIL_CARDS, EMPTY_DETAILS, MIN_AGE,
  ageFrom, detailValid, type Details,
} from "./account";

/* intent + the preference cards, then the deal-breaker card, then the
   identity cards — one continuous run so the progress bar means something. */
const CARDS: Question[] = [INTENT, ...QUESTIONS];
const DEALBREAKER_STEP = CARDS.length;
/* Working hours is free text, so it sits with the typing cards rather than
   in the middle of the tap-through run. */
const WORK_STEP = DEALBREAKER_STEP + 1;
const DETAIL_STEP = WORK_STEP + 1;
const TOTAL = DETAIL_STEP + DETAIL_CARDS.length;

type Answers = Record<string, string | string[]>;
type Session = {
  step: number;
  answers: Answers;
  dealbreakers: string[];
  details: Details;
};

const EMPTY: Session = { step: 0, answers: {}, dealbreakers: [], details: EMPTY_DETAILS };

export default function RapidfirePage() {
  const router = useRouter();
  /* In-memory only — every visit starts at card one. Nothing consumes the answers
     yet, so they go to the backend rather than storage when /browse starts filtering. */
  const [session, setSession] = useState<Session>(EMPTY);
  const [dir, setDir] = useState<"fwd" | "back">("fwd");
  const { step, answers, dealbreakers, details } = session;

  const goBack = () => {
    if (step === 0) return;
    setDir("back");
    setSession({ ...session, step: step - 1 });
  };

  const goNext = (next: Session = session) => {
    setDir("fwd");
    setSession({ ...next, step: step + 1 });
  };

  const pickSingle = (key: string, v: string) =>
    goNext({ ...session, answers: { ...answers, [key]: v } });

  const toggleMulti = (key: string, v: string) => {
    const current = (answers[key] as string[]) || [];
    setSession({
      ...session,
      answers: {
        ...answers,
        [key]: current.includes(v) ? current.filter((x) => x !== v) : [...current, v],
      },
    });
  };

  const toggleDealbreaker = (key: string) => {
    if (dealbreakers.includes(key)) {
      setSession({ ...session, dealbreakers: dealbreakers.filter((k) => k !== key) });
    } else if (dealbreakers.length < MAX_DEALBREAKERS) {
      setSession({ ...session, dealbreakers: [...dealbreakers, key] });
    }
  };

  /* Dragging one handle past the other carries it along, which is friendlier
     than refusing to move. */
  const setBudget = (card: Question, n: number, which: "low" | "high") => {
    const [lo, hi] = budget(card, answers);
    const next: [number, number] = which === "low" ? [n, Math.max(n, hi)] : [Math.min(n, lo), n];
    setSession({ ...session, answers: { ...answers, [card.key]: `${next[0]}-${next[1]}` } });
  };

  const setDetail = (k: keyof Details, v: string) =>
    setSession({ ...session, details: { ...details, [k]: v } });

  const finish = () => router.push("/browse");

  const progress = ((step + 1) / TOTAL) * 100;
  const card = step === WORK_STEP ? WORK : CARDS[step];
  const onDealbreakers = step === DEALBREAKER_STEP;
  const detailCard = step >= DETAIL_STEP ? DETAIL_CARDS[step - DETAIL_STEP] : null;
  const age = ageFrom(details.dob);
  const lastStep = step === TOTAL - 1;

  /* Her answers restated as hard limits. Answers with no sensible limit
     (what she eats, how much she works out) never reach this card. */
  const limits = QUESTIONS.flatMap((q) => {
    if (q.kind === "multi" || q.kind === "text") return [];
    if (q.kind === "range") {
      const v = answers[q.key];
      if (!v || !q.range) return [];
      const [lo, hi] = budget(q, answers);
      return [{ key: q.key, text: q.range.limit(lo, hi) }];
    }
    const picked = q.options.find((o) => o.v === answers[q.key]);
    return picked?.limit ? [{ key: q.key, text: picked.limit }] : [];
  }).sort((a, b) => TAG_PRIORITY.indexOf(a.key) - TAG_PRIORITY.indexOf(b.key));

  const atCap = dealbreakers.length >= MAX_DEALBREAKERS;

  return (
    <div style={{
      minHeight: "100dvh",
      display: "flex",
      justifyContent: "center",
      padding: "72px 24px 40px",
    }}>
      <MapBackdrop />

      {step > 0 ? (
        <button onClick={goBack} aria-label="Previous question" style={backStyle}>
          <Chevron />
          Back
        </button>
      ) : (
        <Link href="/signup" style={backStyle}>
          <Chevron />
          Back
        </Link>
      )}

      <div
        key={step}
        data-dir={dir}
        className="rf-card"
        style={{
          /* margin:auto rather than align-items:center — a tall card (someone with
             opinions on everything) stays fully scrollable instead of clipping its top. */
          margin: "auto",
          padding: "30px 30px 26px",
          width: "100%",
          maxWidth: "400px",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
        }}
      >
        {/* Wordmark + progress */}
        <div style={{ display: "flex", flexDirection: "column", gap: "13px" }}>
          <span className="font-display" style={{ fontSize: "13px", fontWeight: 700, color: "var(--sage-deep)", letterSpacing: "0.01em" }}>
            FemmeFlats
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div className="rf-track">
              <div className="rf-fill" style={{ width: `${progress}%` }} />
            </div>
            <span style={{
              fontSize: "10.5px",
              fontWeight: 600,
              letterSpacing: "0.07em",
              color: "var(--sage-muted)",
              whiteSpace: "nowrap",
              fontVariantNumeric: "tabular-nums",
            }}>
              {lastStep ? "LAST ONE" : `${step + 1} / ${TOTAL}`}
            </span>
          </div>
        </div>

        {detailCard ? (
          <DetailFace
            card={detailCard}
            details={details}
            age={age}
            onChange={setDetail}
            onNext={() => (lastStep ? finish() : goNext())}
            lastStep={lastStep}
          />
        ) : onDealbreakers ? (
          <>
            <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
              <h1 className="font-display" style={headingStyle}>Non-negotiables</h1>
              <p style={subStyle}>
                Based on what you told us. Pick up to {MAX_DEALBREAKERS} you won&apos;t bend on. We&apos;ll never show you
                someone who clashes with them.
              </p>
            </div>

            {limits.length === 0 ? (
              <p style={{ ...subStyle, fontStyle: "italic" }}>
                You skipped the questions this is built from, so there&apos;s nothing to lock in yet. You can set your
                limits later from your profile.
              </p>
            ) : (
              <>
                <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
                  {limits.map(({ key, text }) => {
                    const selected = dealbreakers.includes(key);
                    return (
                      <button
                        key={key}
                        className="rf-row"
                        data-selected={selected}
                        aria-pressed={selected}
                        disabled={!selected && atCap}
                        onClick={() => toggleDealbreaker(key)}
                      >
                        <span>{text}</span>
                        <span className="rf-check">
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="var(--ivory)" strokeWidth={3.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                      </button>
                    );
                  })}
                </div>
                <span style={{ fontSize: "11.5px", color: "var(--sage-muted)", textAlign: "center", marginTop: "-8px" }}>
                  {dealbreakers.length} of {MAX_DEALBREAKERS} chosen
                  {atCap ? ", that's the limit" : ""}
                </span>
              </>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: "13px", alignItems: "center" }}>
              <button className="btn-primary" style={ctaStyle} onClick={() => goNext()}>
                {dealbreakers.length > 0 ? "Lock these in" : "Skip for now"}
              </button>
              <span style={{ fontSize: "11px", color: "var(--sage-muted)" }}>
                You can change any of this later.
              </span>
            </div>
          </>
        ) : (
          <>
            <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
              <h1 className="font-display" style={headingStyle}>{card.q}</h1>
              {card.sub && <p style={subStyle}>{card.sub}</p>}
            </div>

            {card.kind === "text" ? (
              <>
                <input
                  className="rf-input"
                  value={(answers[card.key] as string) ?? ""}
                  placeholder={card.text?.placeholder}
                  autoFocus
                  onChange={(e) => setSession({ ...session, answers: { ...answers, [card.key]: e.target.value } })}
                  onKeyDown={(e) => { if (e.key === "Enter") goNext(); }}
                />
                <button className="btn-primary" style={ctaStyle} onClick={() => goNext()}>Continue</button>
              </>
            ) : card.kind === "range" && card.range ? (
              <>
                <div className="rf-range">
                  <output className="font-display">
                    {card.range.format(budget(card, answers)[0])}
                    <i>to</i>
                    {card.range.format(budget(card, answers)[1])}
                  </output>

                  <label className="rf-range-row">
                    <span>Minimum</span>
                    <input
                      type="range"
                      min={card.range.min} max={card.range.max} step={card.range.step}
                      value={budget(card, answers)[0]}
                      onChange={(e) => setBudget(card, Number(e.target.value), "low")}
                    />
                  </label>

                  <label className="rf-range-row">
                    <span>Maximum</span>
                    <input
                      type="range"
                      min={card.range.min} max={card.range.max} step={card.range.step}
                      value={budget(card, answers)[1]}
                      onChange={(e) => setBudget(card, Number(e.target.value), "high")}
                    />
                  </label>

                  <div className="rf-range-ends">
                    <span>{card.range.format(card.range.min)}</span>
                    <span>{card.range.format(card.range.max)}+</span>
                  </div>
                </div>
                <button
                  className="btn-primary"
                  style={ctaStyle}
                  onClick={() => {
                    const [lo, hi] = budget(card, answers);
                    goNext({ ...session, answers: { ...answers, [card.key]: `${lo}-${hi}` } });
                  }}
                >
                  Continue
                </button>
              </>
            ) : card.kind === "multi" ? (
              <>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {card.options.map((o) => {
                    const selected = ((answers[card.key] as string[]) || []).includes(o.v);
                    return (
                      <button
                        key={o.v}
                        className="rf-chip"
                        data-selected={selected}
                        aria-pressed={selected}
                        onClick={() => toggleMulti(card.key, o.v)}
                      >
                        {o.label}
                      </button>
                    );
                  })}
                </div>
                <button className="btn-primary" style={ctaStyle} onClick={() => goNext()}>
                  Continue
                </button>
              </>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {card.options.map((o) => (
                  <button
                    key={o.v}
                    className="rf-opt"
                    data-selected={answers[card.key] === o.v}
                    onClick={() => pickSingle(card.key, o.v)}
                  >
                    <span style={{ display: "block" }}>{o.label}</span>
                    {o.hint && (
                      <span style={{ display: "block", fontSize: "11.5px", fontWeight: 400, opacity: 0.6, marginTop: "3px" }}>
                        {o.hint}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}

            <div style={{ display: "flex", justifyContent: "center" }}>
              <button className="rf-skip" onClick={() => goNext()}>Skip this one</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function DetailFace({
  card,
  details,
  age,
  onChange,
  onNext,
  lastStep,
}: {
  card: (typeof DETAIL_CARDS)[number];
  details: Details;
  age: number | null;
  onChange: (k: keyof Details, v: string) => void;
  onNext: () => void;
  lastStep: boolean;
}) {
  const ok = detailValid(card, details);
  const copy = {
    name: ["What should we call you?", "Pulled from your Google account. Change it if it's not how you'd introduce yourself."],
    dob: ["When were you born?", "Only your age is ever shown on your profile, never the date."],
    phone: ["Your mobile number", "Used for verification and nothing else. It stays hidden until you choose to share it."],
    email: ["Signed in as", "This is the Google account you joined with, so it can't be changed here."],
  }[card];

  return (
    <>
      <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
        <h1 className="font-display" style={headingStyle}>{copy[0]}</h1>
        <p style={subStyle}>{copy[1]}</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {card === "name" && (
          <>
            <Field label="First name" required>
              <input
                className="rf-input" value={details.first} autoComplete="given-name"
                onChange={(e) => onChange("first", e.target.value)}
              />
            </Field>
            <Field label="Middle name" hint="(optional)">
              <input
                className="rf-input" value={details.middle} autoComplete="additional-name"
                onChange={(e) => onChange("middle", e.target.value)}
              />
            </Field>
            <Field label="Last name" required>
              <input
                className="rf-input" value={details.last} autoComplete="family-name"
                onChange={(e) => onChange("last", e.target.value)}
              />
            </Field>
          </>
        )}

        {card === "dob" && (
          <Field label="Date of birth" required>
            <input
              className="rf-input" type="date" value={details.dob}
              max={new Date().toISOString().slice(0, 10)}
              onChange={(e) => onChange("dob", e.target.value)}
            />
            {age !== null && (
              <span className="rf-age" data-bad={age < MIN_AGE}>
                {age < MIN_AGE
                  ? `FemmeFlats is for ${MIN_AGE} and over`
                  : `That makes you ${age}`}
              </span>
            )}
          </Field>
        )}

        {card === "phone" && (
          <Field label="Mobile number" required>
            <div className="rf-input-row">
              <span className="rf-prefix">+91</span>
              <input
                className="rf-input" type="tel" inputMode="numeric" value={details.phone}
                placeholder="98765 43210" maxLength={10} autoComplete="tel-national"
                onChange={(e) => onChange("phone", e.target.value.replace(/\D/g, "").slice(0, 10))}
              />
            </div>
          </Field>
        )}

        {card === "email" && (
          <Field label="Email">
            <div className="rf-readonly">
              <span>{ACCOUNT.email}</span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <rect x="4" y="11" width="16" height="9" rx="2" />
                <path d="M8 11V8a4 4 0 018 0v3" />
              </svg>
            </div>
          </Field>
        )}
      </div>

      <button className="btn-primary" style={ctaStyle} disabled={!ok} onClick={onNext}>
        {lastStep ? "Finish and start browsing" : "Continue"}
      </button>
    </>
  );
}

function Field({
  label,
  required,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="rf-field">
      <span className="rf-label">
        {label}
        {required && <b>*</b>}
        {hint && <i>{hint}</i>}
      </span>
      {children}
    </label>
  );
}

/* Untouched sliders still need a position, so fall back to the card's own
   starting pair rather than to zero. */
function budget(card: Question, answers: Record<string, string | string[]>): [number, number] {
  const v = answers[card.key];
  if (typeof v === "string" && v.includes("-")) {
    const [lo, hi] = v.split("-").map(Number);
    if (Number.isFinite(lo) && Number.isFinite(hi)) return [lo, hi];
  }
  return [card.range?.initLow ?? 0, card.range?.initHigh ?? 0];
}

const headingStyle: React.CSSProperties = {
  fontSize: "25px",
  fontWeight: 600,
  color: "var(--sage-dark)",
  lineHeight: 1.2,
  letterSpacing: "-0.01em",
};

const subStyle: React.CSSProperties = {
  fontSize: "12.5px",
  color: "var(--sage-muted)",
  lineHeight: 1.62,
};

const ctaStyle: React.CSSProperties = {
  width: "100%",
  padding: "14px",
  fontSize: "13.5px",
};

const backStyle: React.CSSProperties = {
  position: "fixed",
  top: "24px",
  left: "24px",
  display: "flex",
  alignItems: "center",
  gap: "6px",
  textDecoration: "none",
  color: "var(--sage-deep)",
  fontSize: "13px",
  fontWeight: 500,
  background: "none",
  border: "none",
  cursor: "pointer",
  fontFamily: "Inter, sans-serif",
  padding: 0,
};

function Chevron() {
  return (
    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
    </svg>
  );
}
