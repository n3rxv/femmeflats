"use client";
import { useEffect } from "react";
import Link from "next/link";
import { CITY, type Profile } from "./profiles";

/* A grid wants a panel, not a second deck: once you've compared a shelf of
   people, you open one and read all of her at once. */
export default function Detail({
  p,
  onClose,
  onWishlist,
  wishlisted,
}: {
  p: Profile;
  onClose: () => void;
  onWishlist: () => void;
  wishlisted: boolean;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="dt-scrim" onClick={onClose} role="dialog" aria-modal="true" aria-label={p.name}>
      <div className="dt" onClick={(e) => e.stopPropagation()}>
        <button className="dt-close" onClick={onClose} aria-label="Close">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div className="dt-head">
          <div className="dt-art">
            {/* eslint-disable-next-line @next/next/no-img-element -- remote mock avatars, and images.unoptimized is on, so next/image buys nothing here */}
            <img src={p.photo} alt="" />
          </div>
          <div className="dt-id">
            <span className="dt-match">{p.match}% match</span>
            <h2 className="font-display">{p.name}<em>{p.age}</em></h2>
            <div className="dt-place">{p.locality}, {CITY}</div>
            <div className="dt-active"><i style={{ background: p.activeDot }} />{p.activeStatus}</div>
            <p className="font-display dt-bio">&ldquo;{p.bio}&rdquo;</p>
            <div className="dt-rent">
              <span className="font-display"><i>₹</i>{p.rent.replace("₹", "")}</span>
              <small>per month · {p.lookingFor} · from {p.moveIn}</small>
            </div>
          </div>
        </div>

        <Block title="How she lives">
          <div className="dt-pills">
            {p.preferences.map((t) => <span key={t} className="preference-tag">{t}</span>)}
          </div>
        </Block>

        <Block title="Won't budge on">
          <div className="dt-limits">
            {p.limits.map((l) => <div key={l} className="dt-limit"><span /> {l}</div>)}
          </div>
        </Block>

        <Block title="About her">
          <dl className="dt-rows">
            {([["Work", p.work], ["Studied", p.college], ["Zodiac", p.zodiac], ["Speaks", p.languages.join(", ")]] as [string, string][])
              .map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </Block>

        <div className="dt-actions">
          <button className="btn-ghost" onClick={onWishlist}>
            {wishlisted ? "♥ Wishlisted" : "♡ Wishlist"}
          </button>
          <Link href="/signup" className="btn-primary" style={{ textAlign: "center" }}>
            Message {p.name.split(" ")[0]} →
          </Link>
        </div>
      </div>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="dt-block">
      <h3>{title}</h3>
      {children}
    </section>
  );
}
