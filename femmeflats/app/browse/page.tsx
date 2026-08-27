"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import GridCard from "./GridCard";
import Detail from "./Detail";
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
  const [saved, setSaved] = useState<number[]>([]);

  const sorted = useMemo(() => {
    const fn = SORTS.find((s) => s.key === sort)!.fn;
    return [...PROFILES].sort(fn);
  }, [sort]);

  /* The shelf up top is always the best matches, whatever the grid is sorted by. */
  const top = useMemo(() => [...PROFILES].sort((a, b) => b.match - a.match).slice(0, 8), []);

  const profile = open === null ? null : PROFILES.find((p) => p.id === open) ?? null;
  const toggleSaved = (id: number) =>
    setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <div style={{ minHeight: "100dvh", background: "var(--sage)" }}>
      <MapBackdrop />

      <header className="gp-nav">
        <Link href="/" style={{ textDecoration: "none" }}>
          <span className="font-display" style={{ fontSize: "18px", fontWeight: 700, color: "var(--sage-dark)" }}>
            FemmeFlats
          </span>
        </Link>
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          {saved.length > 0 && <span className="gp-saved">{saved.length} wishlisted</span>}
          <Link href="/login" className="btn-ghost" style={{ fontSize: "12px", padding: "8px 16px" }}>Log in</Link>
          <Link href="/signup" className="btn-primary" style={{ fontSize: "12px", padding: "8px 16px" }}>Join free</Link>
        </div>
      </header>

      <main className="gp">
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
            {top.map((p) => <GridCard key={p.id} p={p} onOpen={() => setOpen(p.id)} />)}
          </div>
        </section>

        <section className="gp-section">
          <div className="gp-section-head">
            <h2 className="font-display">Everyone nearby</h2>
            <div className="gp-sorts">
              {SORTS.map((s) => (
                <button
                  key={s.key}
                  className="gp-sort"
                  data-on={sort === s.key}
                  onClick={() => setSort(s.key)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
          <div className="gp-grid">
            {sorted.map((p) => <GridCard key={p.id} p={p} onOpen={() => setOpen(p.id)} />)}
          </div>
        </section>
      </main>

      {profile && (
        <Detail
          p={profile}
          onClose={() => setOpen(null)}
          wishlisted={saved.includes(profile.id)}
          onWishlist={() => toggleSaved(profile.id)}
        />
      )}
    </div>
  );
}
