"use client";
import { useEffect, useRef, useState } from "react";

/* A rack of cards centred on the one in question, with the pack trailing off
   both sides: upcoming cards to the right, ones you've already passed to the
   left. Advancing slides the whole rack one slot left, so no card ever jumps
   from one side to the other — everything moves in the same direction.

   Fan owns geometry and drag physics only. Callers hand it items already
   carrying a `slot` (0 = centre, +n = nth to the right, -n = nth to the left). */

const CARD_W = 320;
const CARD_H = 468;
const PEEK = 104;     // visible edge of each card behind its neighbour
const SCALE = 0.055;  // depth: each step back is noticeably smaller
const GAP = 34;       // extra breathing room, so the centre card reads as lifted out
/* Origin is centre, so scaling pulls each edge in by half of what it loses.
   Add that back or the peek narrows the further out you go. */
const SHIFT = PEEK + (CARD_W * SCALE) / 2;
const SWIPE = 55;     // px of travel that commits to a change

export const SIDE = 4;          // slots visible each way
export const MOUNTED = SIDE + 1; // one extra each way, parked invisible, to animate in

export type Variant = "profiles" | "info";

export type FanItem = {
  key: string;
  slot: number;
  spine: string;
  spineLight?: boolean;
  node: React.ReactNode;
};

/* How hard the rack recedes. Only worth going strong when the centre card is
   text — that's when neighbouring copy collides with what you're reading. A
   photo in the centre has no such clash, and ghosting its neighbours just
   makes the rack look empty. */
const FADE = {
  /* Untouched — the rack stays fully legible behind a photo. */
  none: { first: 0.93, drop: 0.07, floor: 0.72 },
  /* Profile rack: names and rents sit right against the centre card, so they
     pull back enough to stop competing without going ghostly. */
  soft: { first: 0.46, drop: 0.09, floor: 0.19 },
  strong: { first: 0.34, drop: 0.08, floor: 0.1 },
};

export type Fade = keyof typeof FADE;

function cardStyle(slot: number, drag: number, fade: Fade): React.CSSProperties {
  const step = Math.abs(slot);
  const x = slot * SHIFT + Math.sign(slot) * GAP + drag * 0.85;
  const f = FADE[fade];
  return {
    transform: `translateX(${x}px) scale(${1 - step * SCALE})`,
    /* Shadows spread and weaken with depth, which sells the z-gap that a flat
       2D scale on its own can't. */
    boxShadow:
      step === 0
        ? undefined
        : `0 ${10 + step * 5}px ${26 + step * 12}px rgba(45, 58, 45, ${Math.max(0.03, 0.11 - step * 0.02).toFixed(3)})`,
    /* Past the window: parked off-rack, invisible, waiting to slide in. */
    opacity:
      step > SIDE ? 0 : step === 0 ? 1 : Math.max(f.floor, f.first - (step - 1) * f.drop),
    zIndex: 50 - step,
    pointerEvents: slot === 0 ? "auto" : "none",
  };
}

export default function Fan({
  items,
  variant,
  fade,
  onNext,
  onPrev,
  onTap,
}: {
  items: FanItem[];
  /* Which rack this is — kept in the DOM for styling and debugging. */
  variant: Variant;
  /* How hard the off-centre cards recede. */
  fade: Fade;
  onNext: () => void;
  onPrev: () => void;
  onTap: () => void;
}) {
  /* Pointer events cover mouse, touch and pen in one path. */
  const [drag, setDrag] = useState(0);
  const [dragging, setDragging] = useState(false);
  const from = useRef(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onNext, onPrev]);

  const onDown = (e: React.PointerEvent) => {
    from.current = e.clientX;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onMove = (e: React.PointerEvent) => {
    if (dragging) setDrag(e.clientX - from.current);
  };

  const onUp = () => {
    if (!dragging) return;
    setDragging(false);
    /* Barely moved? That was a tap. */
    if (Math.abs(drag) < 6) onTap();
    else if (drag <= -SWIPE) onNext();
    else if (drag >= SWIPE) onPrev();
    setDrag(0);
  };

  return (
    <div
      className="deck"
      data-fan={variant}
      data-fade={fade}
      data-dragging={dragging}
      style={{ height: CARD_H }}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      {items.map((it) => (
        <article
          key={it.key}
          className="deck-card"
          data-slot={it.slot}
          style={{ height: CARD_H, ...cardStyle(it.slot, drag, fade) }}
          aria-hidden={it.slot !== 0}
        >
          {/* Reads down the exposed sliver, so every card in the rack announces itself. */}
          <span className="deck-spine" data-light={it.spineLight ?? false} data-mirror={it.slot < 0}>
            {it.spine}
          </span>
          {/* Blurred separately from the spine, so labels stay sharp while the
              card's own copy goes unreadable and stops competing. */}
          <div className="deck-body">{it.node}</div>
        </article>
      ))}
    </div>
  );
}
