import { CITY, type Profile } from "./profiles";

export const INFO_LABELS = ["01 · Photo", "02 · How she lives", "03 · The flat", "04 · About her", "05 · Won't budge on"];

/* The face shown in the pack of profiles — one card per person. */
export function ProfileCard({ p }: { p: Profile }) {
  return (
    <div className="deck-photo">
      {/* eslint-disable-next-line @next/next/no-img-element -- remote mock avatars, and images.unoptimized is on, so next/image buys nothing here */}
      <img src={p.photo} alt="" />
      {/* Pulls wildly different stock photos toward one palette. */}
      <div className="deck-photo-grade" />
      <div className="deck-photo-veil" />

      <div className="deck-photo-top">
        <MatchRing value={p.match} />
        {p.verified && (
          <span className="deck-verified-pill">
            <Check /> Verified
          </span>
        )}
      </div>

      <div className="deck-photo-meta">
        <div className="deck-photo-tags">
          {p.preferences.slice(0, 3).map((t) => <span key={t}>{t}</span>)}
        </div>
        <div className="deck-photo-row">
          <div className="deck-id">
            <h2 className="font-display deck-name">{p.name}<em>{p.age}</em></h2>
            <div className="deck-place">
              <Pin /> {p.locality}
            </div>
          </div>
          <span className="deck-active">
            <i style={{ background: p.activeDot }} />
            {p.activeStatus.replace("Active ", "")}
          </span>
        </div>
        <div className="deck-photo-foot">
          <span className="deck-photo-rent">{p.rent}<small> / mo</small></span>
          <span className="deck-open">Open <Arrow /></span>
        </div>
      </div>
    </div>
  );
}

/* Match as a dial rather than a number in a box — readable at a glance
   even on the shrunken cards further back in the rack. */
function MatchRing({ value, dark }: { value: number; dark?: boolean }) {
  const r = 17;
  const c = 2 * Math.PI * r;
  return (
    <span className="deck-ring" data-dark={dark ?? false}>
      <svg width="42" height="42" viewBox="0 0 42 42">
        <circle cx="21" cy="21" r={r} stroke={dark ? "rgba(107,127,107,0.24)" : "rgba(248,246,240,0.3)"} strokeWidth="2.5" fill="none" />
        <circle
          cx="21" cy="21" r={r}
          stroke="var(--sand)" strokeWidth="2.5" fill="none" strokeLinecap="round"
          strokeDasharray={`${(value / 100) * c} ${c}`}
          transform="rotate(-90 21 21)"
        />
      </svg>
      <b>{value}</b>
    </span>
  );
}

function Pin() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <circle cx="12" cy="11" r="2.6" />
    </svg>
  );
}

function Check() {
  return (
    <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/* Card 01 as a strip rather than a portrait: a round avatar the size of a
   profile picture, with her name and status read across instead of down. */
export function IdentityCard({ p }: { p: Profile }) {
  return (
    <div className="sp-id">
      <div className="sp-avatar">
        {/* eslint-disable-next-line @next/next/no-img-element -- remote mock avatars, and images.unoptimized is on, so next/image buys nothing here */}
        <img src={p.photo} alt="" />
      </div>

      <div className="sp-id-main">
        <span className="deck-eyebrow">01<i>/05</i></span>
        <h2 className="font-display sp-id-name">{p.name}<em>{p.age}</em></h2>
        <div className="sp-id-place"><Pin /> {p.locality}, {CITY}</div>
        <div className="sp-id-active"><i style={{ background: p.activeDot }} />{p.activeStatus}</div>
      </div>

      <p className="font-display sp-id-quote">&ldquo;{p.bio}&rdquo;</p>

      <div className="sp-id-side">
        <MatchRing value={p.match} dark />
        {p.verified && <span className="sp-id-verified"><Check /> Verified</span>}
      </div>
    </div>
  );
}

/* The five info cards for a selected profile. */
export function InfoCard({ index, p }: { index: number; p: Profile }) {
  switch (index) {
    case 0:
      return (
        <div className="deck-photo">
          {/* eslint-disable-next-line @next/next/no-img-element -- remote mock avatars, and images.unoptimized is on, so next/image buys nothing here */}
          <img src={p.photo} alt="" />
          <div className="deck-photo-grade" />
          <div className="deck-photo-veil" />

          <div className="deck-photo-top">
            <MatchRing value={p.match} />
            {p.verified && (
              <span className="deck-verified-pill">
                <Check /> Verified
              </span>
            )}
          </div>

          <div className="deck-photo-meta">
            <div className="deck-photo-row">
              <div className="deck-id">
                <h2 className="font-display deck-name">{p.name}<em>{p.age}</em></h2>
                <div className="deck-place">
                  <Pin /> {p.locality}
                </div>
              </div>
              <span className="deck-active">
                <i style={{ background: p.activeDot }} />
                {p.activeStatus.replace("Active ", "")}
              </span>
            </div>
          </div>
        </div>
      );

    case 1:
      return (
        <Face n={2} title="How she lives">
          <div className="deck-pills">
            {p.preferences.map((t) => <span key={t} className="preference-tag">{t}</span>)}
          </div>
        </Face>
      );

    case 2:
      return (
        <Face n={3} title="The flat">
          <div className="deck-rent">
            <span className="font-display">
              <i>₹</i>{p.rent.replace("₹", "")}
            </span>
            <small>per month, per person</small>
          </div>
          <Rows rows={[["Area", `${p.locality}, ${CITY}`], ["Setup", p.lookingFor], ["Move-in", p.moveIn]]} />
        </Face>
      );

    case 3:
      return (
        <Face n={4} title="About her">
          <Rows rows={[["Work", p.work], ["Studied", p.college], ["Zodiac", p.zodiac], ["Speaks", p.languages.join(", ")]]} />
        </Face>
      );

    default:
      return (
        <Face n={5} title="Won&apos;t budge on" foot="She won&apos;t be matched with anyone who clashes with these.">
          <div className="deck-limits">
            {p.limits.map((l) => (
              <div key={l} className="deck-limit">
                <span className="deck-limit-mark" />
                {l}
              </div>
            ))}
          </div>
        </Face>
      );
  }
}

function Face({
  n,
  title,
  children,
  foot,
}: {
  n: number;
  title: string;
  children: React.ReactNode;
  foot?: string;
}) {
  return (
    <div className="deck-face">
      <header className="deck-face-head">
        <span className="deck-eyebrow">
          {String(n).padStart(2, "0")}<i>/{String(INFO_LABELS.length).padStart(2, "0")}</i>
        </span>
        <h3 className="font-display deck-face-title">{title}</h3>
      </header>
      <div className="deck-face-body">{children}</div>
      {foot && <p className="deck-face-foot">{foot}</p>}
    </div>
  );
}

function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="deck-rows">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
