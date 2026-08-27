"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import GridCard from "./GridCard";
import Fan, { type FanItem } from "./Fan";
import { InfoCard, INFO_LABELS } from "./cards";
import { CITY, PROFILES, type Profile } from "./profiles";
import MapBackdrop from "../components/MapBackdrop";

/* Sorting is real, not decorative — each of these answers a question someone
   actually asks while flat-hunting. */
const SORTS = [
  { key: "match", label: "Best match", fn: (a: Profile, b: Profile) => b.match - a.match },
  { key: "rent-low", label: "Rent: low first", fn: (a: Profile, b: Profile) => rupees(a) - rupees(b) },
  { key: "rent-high", label: "Rent: high first", fn: (a: Profile, b: Profile) => rupees(b) - rupees(a) },
  { key: "active", label: "Recently active", fn: (a: Profile, b: Profile) => recency(a) - recency(b) },
] as const;

const rupees = (p: Profile) => Number(p.rent.replace(/[^\d]/g, ""));
const recency = (p: Profile) => {
  const s = p.activeStatus;
  if (s.includes("today")) return 0;
  if (s.includes("yesterday")) return 1;
  return Number(s.match(/\d+/)?.[0] ?? 99);
};

export default function BrowsePage() {
  const [sort, setSort] = useState<(typeof SORTS)[number]["key"]>("match");
  const [open, setOpen] = useState<number | null>(null);
  const [card, setCard] = useState(0);
  const [saved, setSaved] = useState<number[]>([]);

  const sorted = useMemo(() => {
    const fn = SORTS.find((s) => s.key === sort)!.fn;
    return [...PROFILES].sort(fn);
  }, [sort]);

  /* The shelf up top is always the best matches, whatever the grid is sorted by. */
  const top = useMemo(() => [...PROFILES].sort((a, b) => b.match - a.match).slice(0, 8), []);

  const openProfile = (id: number) => { setOpen(id); setCard(0); };

  /* ── Opened profile: the same five-card rack as the other design ──── */
  if (open !== null) {
    const p = PROFILES.find((x) => x.id === open)!;
    const items: FanItem[] = INFO_LABELS.map((label, i) => ({
      key: `info-${i}`,
      slot: i - card,
      spine: label,
      spineLight: i === 0,
      node: <InfoCard index={i} p={p} />,
    }));
    const step = (d: number) => setCard((c) => (c + d + INFO_LABELS.length) % INFO_LABELS.length);

    return (
      <Shell saved={saved.length}>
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
          <button
            className="btn-ghost"
            onClick={() => setSaved((s) => (s.includes(p.id) ? s.filter((x) => x !== p.id) : [...s, p.id]))}
          >
            {saved.includes(p.id) ? "♥ Wishlisted" : "♡ Wishlist"}
          </button>
          <Link href="/signup" className="btn-primary" style={{ textAlign: "center" }}>
            Message {p.name.split(" ")[0]} →
          </Link>
        </div>
      </Shell>
    );
  }

  /* ── The grid ──────────────────────────────────────────────────────── */
  return (
    <Shell saved={saved.length}>
      <div className="gp-head">
        <h1 className="font-display">Your people, somewhere in {CITY}</h1>
        <p>{PROFILES.length} women nearby · tap anyone to read her properly</p>
      </div>

      <section className="gp-section">
        <div className="gp-section-head">
          <h2 className="font-display">Your closest matches</h2>
          <span>Top {top.length} by compatibility</span>
        </div>
        <div className="gp-shelf">
          {top.map((p) => <GridCard key={p.id} p={p} onOpen={() => openProfile(p.id)} />)}
        </div>
      </section>

      <section className="gp-section">
        <div className="gp-section-head">
          <h2 className="font-display">Everyone nearby</h2>
          <div className="gp-sorts">
            {SORTS.map((s) => (
              <button key={s.key} className="gp-sort" data-on={sort === s.key} onClick={() => setSort(s.key)}>
                {s.label}
              </button>
            ))}
          </div>
        </div>
        <div className="gp-grid">
          {sorted.map((p) => <GridCard key={p.id} p={p} onOpen={() => openProfile(p.id)} />)}
        </div>
      </section>
    </Shell>
  );
}

function Shell({ children, saved }: { children: React.ReactNode; saved: number }) {
  return (
    <div style={{ minHeight: "100dvh", background: "var(--sage)", overflowX: "clip" }}>
      <MapBackdrop />
      <header className="gp-nav">
        <Link href="/" style={{ textDecoration: "none" }}>
          <span className="font-display" style={{ fontSize: "18px", fontWeight: 700, color: "var(--sage-dark)" }}>
            FemmeFlats
          </span>
        </Link>
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          {saved > 0 && <span className="gp-saved">{saved} wishlisted</span>}
          <Link href="/login" className="btn-ghost" style={{ fontSize: "12px", padding: "8px 16px" }}>Log in</Link>
          <Link href="/signup" className="btn-primary" style={{ fontSize: "12px", padding: "8px 16px" }}>Join free</Link>
        </div>
      </header>
      <main className="gp">{children}</main>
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
