"use client";
import { useEffect, useRef, useState } from "react";
import { COUNTRIES, findCountry } from "./countries";

/* Country picker welded to the number field rather than sitting beside it, so
   the dial code and the digits read as one value. */
export default function PhoneField({
  iso,
  number,
  onIso,
  onNumber,
}: {
  iso: string;
  number: string;
  onIso: (iso: string) => void;
  onNumber: (n: string) => void;
}) {
  const country = findCountry(iso);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const q = query.trim().toLowerCase();
  const shown = q
    ? COUNTRIES.filter((c) =>
        c.name.toLowerCase().includes(q) || c.dial.includes(q) || c.iso.toLowerCase() === q)
    : COUNTRIES;

  return (
    <div className="rf-phone" ref={box}>
      <button
        type="button"
        className="rf-phone-country"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => { setOpen((o) => !o); setQuery(""); }}
      >
        <span className="rf-flag">{country.flag}</span>
        <span className="rf-dial">{country.dial}</span>
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
        </svg>
      </button>

      <input
        className="rf-phone-number"
        type="tel"
        inputMode="numeric"
        aria-label="Mobile number"
        placeholder={country.sample}
        value={number}
        maxLength={country.len}
        onChange={(e) => onNumber(e.target.value.replace(/\D/g, "").slice(0, country.len))}
      />

      {open && (
        <div className="rf-phone-menu" role="listbox">
          <input
            className="rf-phone-search"
            autoFocus
            placeholder="Search country or code"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="rf-phone-list">
            {shown.map((c) => (
              <button
                type="button"
                key={c.iso}
                role="option"
                aria-selected={c.iso === iso}
                data-on={c.iso === iso}
                onClick={() => {
                  onIso(c.iso);
                  /* Lengths differ, so a number kept from the last country
                     would silently fail the check. */
                  onNumber("");
                  setOpen(false);
                }}
              >
                <span className="rf-flag">{c.flag}</span>
                <span className="rf-phone-name">{c.name}</span>
                <span className="rf-phone-code">{c.dial}</span>
              </button>
            ))}
            {shown.length === 0 && <p className="rf-phone-empty">No country matches that.</p>}
          </div>
        </div>
      )}
    </div>
  );
}
