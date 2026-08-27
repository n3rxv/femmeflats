"use client";
import { useRef, useState } from "react";

/* Three fields plus the calendar, rather than a bare <input type="date">.
   The native control's segments have to be driven one at a time, don't take a
   paste, and print in whatever order the browser locale decides — fine for
   picking next Tuesday, poor for a date you know by heart. The picker stays
   for anyone who would rather scroll to 1998. */

type Parts = { d: string; m: string; y: string };

const split = (iso: string): Parts => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  return m ? { y: m[1], m: m[2], d: m[3] } : { d: "", m: "", y: "" };
};

/* Only a real calendar date counts: this rejects 31 February, which a plain
   range check on each field would happily accept. */
function toIso({ d, m, y }: Parts): string {
  if (d.length < 1 || m.length < 1 || y.length !== 4) return "";
  const day = Number(d), mon = Number(m), yr = Number(y);
  const date = new Date(yr, mon - 1, day);
  if (date.getFullYear() !== yr || date.getMonth() !== mon - 1 || date.getDate() !== day) return "";
  return `${y}-${String(mon).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export default function DobField({
  value,
  onChange,
}: {
  value: string;
  onChange: (iso: string) => void;
}) {
  const [parts, setParts] = useState<Parts>(() => split(value));
  const mRef = useRef<HTMLInputElement>(null);
  const yRef = useRef<HTMLInputElement>(null);
  const dRef = useRef<HTMLInputElement>(null);
  const nativeRef = useRef<HTMLInputElement>(null);

  const push = (next: Parts) => {
    setParts(next);
    onChange(toIso(next));
  };

  const digits = (s: string, max: number) => s.replace(/\D/g, "").slice(0, max);

  return (
    <div className="rf-dob">
      <Seg
        ref={dRef} label="DD" size={2} value={parts.d}
        onValue={(v) => {
          const d = digits(v, 2);
          push({ ...parts, d });
          if (d.length === 2) mRef.current?.focus();
        }}
      />
      <span className="rf-dob-sep">/</span>
      <Seg
        ref={mRef} label="MM" size={2} value={parts.m}
        onValue={(v) => {
          const m = digits(v, 2);
          push({ ...parts, m });
          if (m.length === 2) yRef.current?.focus();
        }}
        onEmptyBack={() => dRef.current?.focus()}
      />
      <span className="rf-dob-sep">/</span>
      <Seg
        ref={yRef} label="YYYY" size={4} value={parts.y}
        onValue={(v) => push({ ...parts, y: digits(v, 4) })}
        onEmptyBack={() => mRef.current?.focus()}
      />

      <button
        type="button"
        className="rf-dob-cal"
        aria-label="Open calendar"
        onClick={() => {
          const el = nativeRef.current;
          if (!el) return;
          /* showPicker throws if the browser won't open it; focusing at least
             puts the native control in reach. */
          try { el.showPicker(); } catch { el.focus(); }
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
          <rect x="3" y="5" width="18" height="16" rx="2.5" />
          <path strokeLinecap="round" d="M3 10h18M8 3v4M16 3v4" />
        </svg>
      </button>

      <input
        ref={nativeRef}
        type="date"
        className="rf-dob-native"
        tabIndex={-1}
        aria-hidden="true"
        max={new Date().toISOString().slice(0, 10)}
        value={toIso(parts)}
        onChange={(e) => push(split(e.target.value))}
      />
    </div>
  );
}

function Seg({
  ref,
  label,
  size,
  value,
  onValue,
  onEmptyBack,
}: {
  ref: React.RefObject<HTMLInputElement | null>;
  label: string;
  size: number;
  value: string;
  onValue: (v: string) => void;
  onEmptyBack?: () => void;
}) {
  return (
    <input
      ref={ref}
      className="rf-dob-seg"
      style={{ width: `${size + 1.4}ch` }}
      inputMode="numeric"
      placeholder={label}
      aria-label={label}
      maxLength={size}
      value={value}
      onChange={(e) => onValue(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Backspace" && value === "" && onEmptyBack) onEmptyBack();
      }}
    />
  );
}
