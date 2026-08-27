"use client";
import { CITY, rentShortLow, rentShortHigh, type Profile } from "./profiles";

/* Square cover, details underneath — the shape record shops and music apps
   settled on, because a square crops predictably and a whole shelf of them
   scans in one pass. */
export default function GridCard({ p, onOpen }: { p: Profile; onOpen: () => void }) {
  return (
    <button className="gc" onClick={onOpen}>
      <div className="gc-art">
        {/* eslint-disable-next-line @next/next/no-img-element -- remote mock avatars, and images.unoptimized is on, so next/image buys nothing here */}
        <img src={p.photo} alt="" />
        <span className="gc-match">
          {p.match}%
          {/* Clipped, not hidden, so it still reads to a screen reader. */}
          <b>match</b>
        </span>
        {p.verified && (
          <span className="gc-check">
            {/* Always in the DOM, just clipped — so it reads to a screen
                reader without needing a title that would double up. */}
            <b>Verified</b>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </span>
        )}
        <span className="gc-active">Last seen {p.lastSeen}</span>
      </div>

      <div className="gc-meta">
        <span className="gc-name">{p.name}<em>{p.age}</em></span>
        <span className="gc-sub">{p.locality}, {CITY}</span>
        <span className="gc-rent">
          {rentShortLow(p)}<i>to</i>{rentShortHigh(p)}
          <small>/ mo</small>
        </span>
      </div>
    </button>
  );
}
