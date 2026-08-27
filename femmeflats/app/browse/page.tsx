"use client";
import { useState } from "react";
import Link from "next/link";
import Fan, { MOUNTED, type FanItem } from "./Fan";
import { ProfileCard, InfoCard, INFO_LABELS } from "./cards";
import { CITY, PROFILES } from "./profiles";
import MapBackdrop from "../components/MapBackdrop";

const mod = (n: number, m: number) => ((n % m) + m) % m;

/* Ordered by match, so the card in the centre is always the best one left. */
const RING = PROFILES.map((_, i) => i).sort((a, b) => PROFILES[b].match - PROFILES[a].match);

const SLOTS = Array.from({ length: MOUNTED * 2 + 1 }, (_, i) => i - MOUNTED);

export default function BrowsePage() {
  /* One cursor into a 20-profile ring. Passing moves it forward, undo moves it
     back — upcoming profiles sit to the right, ones you've passed to the left,
     and nothing ever hops sides because the whole rack shifts one way. */
  const [cursor, setCursor] = useState(0);
  const [saved, setSaved] = useState<number[]>([]);

  const [open, setOpen] = useState<number | null>(null);
  const [card, setCard] = useState(0);

  const current = RING[mod(cursor, RING.length)];

  const pass = () => setCursor((c) => c + 1);
  const undo = () => setCursor((c) => c - 1);
  const wishlist = () => {
    setSaved((s) => (s.includes(current) ? s : [...s, current]));
    pass();
  };

  /* ── Level 2: one profile's info cards ─────────────────── */
  if (open !== null) {
    const p = PROFILES[open];
    const items: FanItem[] = INFO_LABELS.map((label, i) => ({
      key: `info-${i}`,
      slot: i - card,
      spine: label,
      spineLight: i === 0,
      node: <InfoCard index={i} p={p} />,
    }));
    const step = (d: number) => setCard((c) => (c + d + INFO_LABELS.length) % INFO_LABELS.length);

    return (
      <Shell>
        <div className="deck-head">
          <button className="deck-back" onClick={() => setOpen(null)}>
            <Chevron /> All profiles
          </button>
          <h1 className="font-display">{p.name}</h1>
          <p>{INFO_LABELS.length} cards · swipe or tap to move through</p>
        </div>

        <div className="fan-enter" key={`info-${p.id}`}>
          <Fan
            items={items}
            variant="info"
            /* Card 1 is her photo: nothing to read, so the rack stays legible.
               From card 2 on it's text against text, and the neighbours recede. */
            fade={card === 0 ? "none" : "strong"}
            onNext={() => step(1)}
            onPrev={() => step(-1)}
            onTap={() => step(1)}
          />
          <div className="deck-dots">
            {INFO_LABELS.map((l, i) => (
              <button key={l} className="deck-dot" data-on={i === card} aria-label={l} onClick={() => setCard(i)} />
            ))}
          </div>
        </div>

        <div className="deck-actions">
          <button className="btn-ghost" onClick={() => setOpen(null)}>Back</button>
          <button className="btn-ghost">♡ Wishlist</button>
          <Link href="/signup" className="btn-primary" style={{ textAlign: "center" }}>
            Message {p.name.split(" ")[0]} →
          </Link>
        </div>
      </Shell>
    );
  }

  /* ── Level 1: the rack of profiles ─────────────────────── */
  const items: FanItem[] = SLOTS.map((slot) => {
    const p = PROFILES[RING[mod(cursor + slot, RING.length)]];
    return {
      key: `p-${p.id}`,
      slot,
      spine: `${p.name}  ·  ${p.rent}`,
      spineLight: true,
      node: <ProfileCard p={p} />,
    };
  });

  return (
    <Shell>
      <div className="deck-head">
        <h1 className="font-display">Your people, somewhere in {CITY}</h1>
        <p>{PROFILES.length} women nearby · closest matches first · swipe to move, tap to open</p>
      </div>

      <Fan items={items} variant="profiles" fade="soft" onNext={pass} onPrev={undo} onTap={() => { setOpen(current); setCard(0); }} />

      <div className="deck-actions">
        <button className="btn-ghost" onClick={pass}>Not for me</button>
        <button className="btn-ghost" onClick={wishlist}>♡ Wishlist</button>
        <button className="btn-primary" onClick={() => { setOpen(current); setCard(0); }}>Open profile →</button>
      </div>

      <div className="deck-meta">
        <button className="deck-back" onClick={undo}><Chevron /> Undo</button>
        <span>{PROFILES[current].match}% match</span>
        {saved.length > 0 && <span>{saved.length} wishlisted</span>}
      </div>
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: "100dvh", background: "var(--sage)", overflowX: "clip" }}>
      <MapBackdrop />
      <header style={{
        position: "relative", zIndex: 1,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "18px 26px", borderBottom: "1px solid rgba(168,184,168,0.28)",
      }}>
        <Link href="/" style={{ textDecoration: "none" }}>
          <span className="font-display" style={{ fontSize: "18px", fontWeight: 700, color: "var(--sage-dark)" }}>
            FemmeFlats
          </span>
        </Link>
        <div style={{ display: "flex", gap: "10px" }}>
          <Link href="/login" className="btn-ghost" style={{ fontSize: "12px", padding: "8px 16px" }}>Log in</Link>
          <Link href="/signup" className="btn-primary" style={{ fontSize: "12px", padding: "8px 16px" }}>Join free</Link>
        </div>
      </header>
      <main style={{ position: "relative", zIndex: 1, padding: "26px 0 64px" }}>{children}</main>
    </div>
  );
}

function Chevron() {
  return (
    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
    </svg>
  );
}
