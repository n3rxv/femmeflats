/* Ambient art for the browse page: an abstract city plate — blocks, streets,
   two arterial roads and a few search-radius pins, rotated off-axis.

   A map earns its place here in a way the auth arch doesn't: browse is about
   places near you, and unlike a centred motif a plan tiles across the full
   width instead of leaving the flanks empty. Decorative only. */

const STREET = "rgba(107, 127, 107, 0.14)";
const STREET_FINE = "rgba(107, 127, 107, 0.085)";
const BLOCK = "rgba(107, 127, 107, 0.04)";
const ROAD = "rgba(196, 168, 130, 0.34)";

const H = [70, 188, 274, 402, 500, 628, 726, 852, 946];
const V = [104, 236, 352, 486, 588, 730, 872, 1010, 1150, 1288, 1430, 1560];

/* Pins sit on intersections rather than floating free. */
const PINS: [number, number, number][] = [
  [3, 2, 46],
  [7, 5, 30],
  [10, 1, 36],
  [5, 7, 26],
];

export default function MapBackdrop() {
  return (
    <div className="bg-map" aria-hidden="true">
      <svg viewBox="0 0 1600 1000" fill="none" preserveAspectRatio="xMidYMid slice">
        {/* Rotated and oversized so the grid runs off every edge, never framing itself. */}
        <g transform="rotate(-9 800 500) scale(1.22) translate(-145 -90)">
          {/* Blocks — a scattered subset so the plate reads built-up, not uniform */}
          {H.slice(0, -1).map((y, r) =>
            V.slice(0, -1).map((x, c) =>
              (r * 3 + c * 5) % 7 === 0 ? (
                <rect
                  key={`${r}-${c}`}
                  x={x + 5}
                  y={y + 5}
                  width={V[c + 1] - x - 10}
                  height={H[r + 1] - y - 10}
                  rx={3}
                  fill={BLOCK}
                />
              ) : null
            )
          )}

          {/* Streets */}
          {H.map((y, i) => (
            <path key={`h${y}`} d={`M-60 ${y} H1700`} stroke={i % 3 === 0 ? STREET : STREET_FINE} strokeWidth={i % 3 === 0 ? 2 : 1.2} />
          ))}
          {V.map((x, i) => (
            <path key={`v${x}`} d={`M${x} -60 V1080`} stroke={i % 4 === 0 ? STREET : STREET_FINE} strokeWidth={i % 4 === 0 ? 2 : 1.2} />
          ))}

          {/* Arterials, cutting across the grid the way real ones do */}
          <path d="M-60 760 C320 700 520 430 900 360 C1200 300 1420 250 1700 210" stroke={ROAD} strokeWidth={2.6} strokeLinecap="round" />
          <path d="M240 -60 C300 240 430 420 690 560 C900 674 1080 820 1160 1080" stroke={ROAD} strokeWidth={2.2} strokeLinecap="round" />

          {/* Search-radius pins */}
          {PINS.map(([c, r, radius]) => (
            <g key={`${c}-${r}`}>
              <circle cx={V[c]} cy={H[r]} r={radius} stroke={ROAD} strokeWidth={1.4} />
              <circle cx={V[c]} cy={H[r]} r={radius * 0.42} stroke={ROAD} strokeWidth={1.2} opacity={0.6} />
              <circle cx={V[c]} cy={H[r]} r={3.2} fill={ROAD} />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
