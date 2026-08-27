/* Flags drawn as SVG rather than emoji, because regional-indicator pairs fall
   back to letters wherever there's no flag font. They render at 21px wide, so
   these are the readable essentials — bands, cantons, a disc — not heraldry.
   Corners are clipped by CSS border-radius, which avoids a clipPath id per
   flag colliding when the same country appears in both the button and list. */

const H = ([...c]: string[]) =>
  c.map((fill, i) => <rect key={i} y={(16 / c.length) * i} width="24" height={16 / c.length} fill={fill} />);

const V = ([...c]: string[]) =>
  c.map((fill, i) => <rect key={i} x={(24 / c.length) * i} width={24 / c.length} height="16" fill={fill} />);

function shapes(iso: string) {
  switch (iso) {
    case "IN":
      return [
        ...H(["#FF9933", "#FFFFFF", "#138808"]),
        <circle key="c" cx="12" cy="8" r="2.4" fill="none" stroke="#000080" strokeWidth="0.7" />,
        <circle key="d" cx="12" cy="8" r="0.55" fill="#000080" />,
      ];
    case "AE":
      return [
        ...H(["#00843D", "#FFFFFF", "#000000"]),
        <rect key="h" width="7" height="16" fill="#CE1126" />,
      ];
    case "SA":
      return [
        <rect key="g" width="24" height="16" fill="#165D31" />,
        <rect key="w" x="5" y="6.4" width="14" height="1" fill="#FFF" />,
        <rect key="s" x="5" y="9.4" width="14" height="0.9" fill="#FFF" />,
      ];
    case "QA":
      return [
        <rect key="w" width="24" height="16" fill="#FFFFFF" />,
        <path key="m" d="M8 0h16v16H8l3-2-3-2 3-2-3-2 3-2-3-2 3-2z" fill="#8A1538" />,
      ];
    case "KW":
      return [
        ...H(["#007A3D", "#FFFFFF", "#CE1126"]),
        <path key="b" d="M0 0h7l-3 5.33v5.34L7 16H0z" fill="#000000" />,
      ];
    case "OM":
      return [
        ...H(["#FFFFFF", "#C8102E", "#007A3D"]),
        <rect key="h" width="7" height="16" fill="#C8102E" />,
      ];
    case "BH":
      return [
        <rect key="w" width="24" height="16" fill="#FFFFFF" />,
        <path key="r" d="M7 0h17v16H7l3-2.3-3-2.3 3-2.3-3-2.3 3-2.3-3-2.3z" fill="#CE1126" />,
      ];
    case "US":
      return [
        <rect key="w" width="24" height="16" fill="#FFFFFF" />,
        ...[0, 2, 4, 6].map((i) => (
          <rect key={`s${i}`} y={i * 2.29} width="24" height="2.29" fill="#B22234" />
        )),
        <rect key="c" width="10" height="8.6" fill="#3C3B6E" />,
      ];
    case "CA":
      return [
        <rect key="w" width="24" height="16" fill="#FFFFFF" />,
        <rect key="l" width="6" height="16" fill="#D80621" />,
        <rect key="r" x="18" width="6" height="16" fill="#D80621" />,
        <path key="m" d="M12 4l1 2.4 2-.7-.8 2.3 1.8.6-2 1.5.4 1.5-2.4-.6-2.4.6.4-1.5-2-1.5 1.8-.6-.8-2.3 2 .7z" fill="#D80621" />,
      ];
    case "GB":
      return [
        <rect key="b" width="24" height="16" fill="#012169" />,
        <path key="d" d="M0 0l24 16M24 0L0 16" stroke="#FFF" strokeWidth="3.2" />,
        <path key="dr" d="M0 0l24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.8" />,
        <path key="c" d="M12 0v16M0 8h24" stroke="#FFF" strokeWidth="5.3" />,
        <path key="cr" d="M12 0v16M0 8h24" stroke="#C8102E" strokeWidth="3.2" />,
      ];
    case "IE":
      return V(["#169B62", "#FFFFFF", "#FF883E"]);
    case "AU":
    case "NZ":
      return [
        <rect key="b" width="24" height="16" fill="#012169" />,
        <rect key="c" width="11" height="8" fill="#012169" />,
        <path key="d" d="M0 0l11 8M11 0L0 8" stroke="#FFF" strokeWidth="1.7" />,
        <path key="cr" d="M5.5 0v8M0 4h11" stroke="#FFF" strokeWidth="2.6" />,
        <path key="crr" d="M5.5 0v8M0 4h11" stroke="#C8102E" strokeWidth="1.3" />,
        <circle key="s1" cx="18" cy="5" r="1" fill="#FFF" />,
        <circle key="s2" cx="20" cy="9.5" r="0.9" fill={iso === "NZ" ? "#C8102E" : "#FFF"} />,
        <circle key="s3" cx="16" cy="11" r="0.8" fill={iso === "NZ" ? "#C8102E" : "#FFF"} />,
      ];
    case "SG":
      return [
        <rect key="w" width="24" height="16" fill="#FFFFFF" />,
        <rect key="r" width="24" height="8" fill="#ED2939" />,
        <circle key="m" cx="6" cy="4" r="2.6" fill="#FFF" />,
        <circle key="m2" cx="7.4" cy="4" r="2.4" fill="#ED2939" />,
        <circle key="s" cx="9.6" cy="4" r="0.6" fill="#FFF" />,
      ];
    case "MY":
      return [
        <rect key="w" width="24" height="16" fill="#FFFFFF" />,
        ...[0, 2, 4, 6].map((i) => (
          <rect key={`s${i}`} y={i * 2.29} width="24" height="2.29" fill="#CC0001" />
        )),
        <rect key="c" width="12" height="9.1" fill="#010066" />,
        <circle key="m" cx="5" cy="4.6" r="2.4" fill="#FFCC00" />,
        <circle key="m2" cx="6.2" cy="4.6" r="2.2" fill="#010066" />,
      ];
    case "HK":
      return [
        <rect key="r" width="24" height="16" fill="#DE2910" />,
        <circle key="f" cx="12" cy="8" r="3.1" fill="#FFF" />,
        <circle key="c" cx="12" cy="8" r="1.1" fill="#DE2910" />,
      ];
    case "DE":
      return H(["#000000", "#DD0000", "#FFCE00"]);
    case "FR":
      return V(["#002395", "#FFFFFF", "#ED2939"]);
    case "NL":
      return H(["#AE1C28", "#FFFFFF", "#21468B"]);
    case "IT":
      return V(["#008C45", "#F4F5F0", "#CD212A"]);
    case "CH":
      return [
        <rect key="r" width="24" height="16" fill="#FF0000" />,
        <path key="c" d="M12 4.5v7M8.5 8h7" stroke="#FFF" strokeWidth="2.2" />,
      ];
    case "SE":
      return [
        <rect key="b" width="24" height="16" fill="#006AA7" />,
        <path key="c" d="M8 0v16M0 8h24" stroke="#FECC00" strokeWidth="2.6" />,
      ];
    case "ES":
      return [
        <rect key="r" width="24" height="16" fill="#AA151B" />,
        <rect key="y" y="4" width="24" height="8" fill="#F1BF00" />,
      ];
    case "JP":
      return [
        <rect key="w" width="24" height="16" fill="#FFFFFF" />,
        <circle key="c" cx="12" cy="8" r="4.4" fill="#BC002D" />,
      ];
    case "BD":
      return [
        <rect key="g" width="24" height="16" fill="#006A4E" />,
        <circle key="c" cx="10.5" cy="8" r="4.2" fill="#F42A41" />,
      ];
    case "LK":
      return [
        <rect key="m" width="24" height="16" fill="#8D2029" />,
        <rect key="g" x="1" width="3" height="16" fill="#00534E" />,
        <rect key="o" x="4" width="3" height="16" fill="#EB7400" />,
        <rect key="b" x="8" y="2" width="14" height="12" rx="1" fill="none" stroke="#FFBE29" strokeWidth="1" />,
      ];
    case "NP":
      return [
        <rect key="bg" width="24" height="16" fill="#FFFFFF" />,
        <path key="p" d="M7 1l9 6H9l7 6.5H7z" fill="#DC143C" stroke="#003893" strokeWidth="1" strokeLinejoin="round" />,
      ];
    default:
      return [<rect key="d" width="24" height="16" fill="var(--sage-mid)" />];
  }
}

export default function Flag({ iso }: { iso: string }) {
  return (
    <svg className="rf-flag" viewBox="0 0 24 16" width="21" height="14" aria-hidden="true">
      {shapes(iso)}
      <rect width="24" height="16" fill="none" stroke="rgba(45,58,45,0.22)" strokeWidth="1" />
    </svg>
  );
}
