"use client";
import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import GridCard from "./GridCard";
import { IdentityCard, InfoCard, INFO_LABELS } from "./cards";
import { CITY, PROFILES, type Profile } from "./profiles";
import MapBackdrop from "../components/MapBackdrop";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

/* Sorting is real, not decorative — each of these answers a question someone
   actually asks while flat-hunting. */
const SORTS = [
  { key: "match", label: "Best match", fn: (a: Profile, b: Profile) => b.match - a.match },
  { key: "rent-low", label: "Rent: low first", fn: (a: Profile, b: Profile) => a.budgetLow - b.budgetLow },
  { key: "rent-high", label: "Rent: high first", fn: (a: Profile, b: Profile) => b.budgetHigh - a.budgetHigh },
  { key: "active", label: "Recently active", fn: (a: Profile, b: Profile) => a.lastSeenDays - b.lastSeenDays },
] as const;

/* Sort on the ceiling one way and the floor the other, so each order answers
   the question it's actually asked. */
/* Arriving from a chat's "View profile". Read through useSyncExternalStore so
   hydration matches the prerendered HTML — and not useSearchParams, which
   would need a Suspense boundary here for one query string. */
const subscribe = () => () => {};
const readParam = () => new URLSearchParams(window.location.search).get("profile");

export default function BrowsePage() {
  const [sort, setSort] = useState<(typeof SORTS)[number]["key"]>("match");
  /* undefined means untouched, so the URL still decides; null means she
     closed it and the URL shouldn't reopen it. */
  const [open, setOpen] = useState<number | null | undefined>(undefined);
  const param = useSyncExternalStore(subscribe, readParam, () => null);
  const fromUrl = Number(param);
  const openId =
    open !== undefined ? open : fromUrl && PROFILES.some((p) => p.id === fromUrl) ? fromUrl : null;
  const [saved, setSaved] = useState<number[]>([]);

  const sorted = useMemo(() => {
    const fn = SORTS.find((s) => s.key === sort)!.fn;
    return [...PROFILES].sort(fn);
  }, [sort]);

  /* The shelf up top is always the best matches, whatever the grid is sorted by. */
  const top = useMemo(() => [...PROFILES].sort((a, b) => b.match - a.match).slice(0, 8), []);

  const openProfile = (id: number) => setOpen(id);

  /* ── Opened profile: all five cards laid out at once ──────────────── */
  if (openId !== null) {
    const p = PROFILES.find((x) => x.id === openId)!;

    return (
      <Shell saved={saved.length}>
        {/* No name or strapline here: the strip below already carries both, and
            the height they took is worth more to the four cards. */}
        <div className="deck-head">
          <button className="deck-back" onClick={() => setOpen(null)}>
            <Chevron /> All profiles
          </button>
        </div>

        {/* Nothing is stacked, so nothing needs fading, blurring or swiping —
            the whole profile is readable in one pass. */}
        <div className="fan-enter" key={`spread-${p.id}`}>
          <article className="sp-card sp-card-id">
            <IdentityCard p={p} />
          </article>

          <div className="sp-grid">
            {INFO_LABELS.slice(1).map((label, i) => (
              <article key={label} className="sp-card">
                <div className="sp-body">
                  <InfoCard index={i + 1} p={p} />
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="deck-actions">
          <button className="act" onClick={() => setOpen(null)}>
            <Chevron /> Back
          </button>
          <button
            className="act"
            data-on={saved.includes(p.id)}
            onClick={() => setSaved((s) => (s.includes(p.id) ? s.filter((x) => x !== p.id) : [...s, p.id]))}
          >
            <Heart filled={saved.includes(p.id)} />
            {saved.includes(p.id) ? "Wishlisted" : "Wishlist"}
          </button>
          <Link href="/chat" className="act act-primary">
            <Bubble /> Chat with {p.name.split(" ")[0]}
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
    <div className="page-shell" style={{ overflowX: "clip" }}>
      <MapBackdrop />
      <Nav />
      <main className="gp">
        {saved > 0 && <p className="gp-saved">{saved} wishlisted</p>}
        {children}
      </main>
      <Footer />
    </div>
  );
}

function Heart({ filled }: { filled: boolean }) {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.8 5.6a5.5 5.5 0 00-7.8 0L12 6.6l-1-1a5.5 5.5 0 10-7.8 7.8l8.8 8.8 8.8-8.8a5.5 5.5 0 000-7.8z" />
    </svg>
  );
}

function Bubble() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 15a2 2 0 01-2 2H8l-4 4V5a2 2 0 012-2h12a2 2 0 012 2z" />
    </svg>
  );
}

function Chevron() {
  return (
    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
    </svg>
  );
}
