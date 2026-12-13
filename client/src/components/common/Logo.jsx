/*
  Catalogix logo: the "open eye"
  A QR finder ring that is open on the right (so it reads as a C),
  with a coral dot in the middle (the scan point).

  <Logo />                            mark + name, on light backgrounds
  <Logo tone="light" />               on plum / dark backgrounds
  <Logo tone="bare" />                no tile, for navbars on blush/white
  <Logo tone="mono" />                one colour (inherits text colour)
  <Logo variant="mark" size={32} />   mark only (mobile navbar, avatar)

  The name uses Fraunces (already loaded in index.html).
*/

const PLUM = "#3B1D4A";
const CORAL = "#FF6B57";
const BLUSH = "#FFF6F3";

const CELL = 11.5;
const GAP = 3;
const PITCH = CELL + GAP;
const OFF = (64 - (2 * PITCH + CELL)) / 2;
const SMALL = 2.4;
const BIG = 6.4;

const C_CELLS = [
  [0, 0],
  [1, 0],
  [2, 0],
  [0, 1],
  [0, 2],
  [1, 2],
  [2, 2],
];
// only the outer corners of the ring are softened
const BIG_CORNER = { "0,0": 0, "2,0": 1, "2,2": 2, "0,2": 3 }; // tl, tr, br, bl

const TONES = {
  dark: { tile: PLUM, ink: BLUSH, dot: CORAL, text: PLUM },
  light: { tile: BLUSH, ink: PLUM, dot: CORAL, text: BLUSH },
  bare: { tile: null, ink: PLUM, dot: CORAL, text: PLUM },
  mono: {
    tile: null,
    ink: "currentColor",
    dot: "currentColor",
    text: "currentColor",
  },
};

function cellPath(c, r) {
  const x = OFF + c * PITCH;
  const y = OFF + r * PITCH;
  const s = CELL;
  const rad = [SMALL, SMALL, SMALL, SMALL];
  const big = BIG_CORNER[`${c},${r}`];
  if (big !== undefined) rad[big] = BIG;
  const [tl, tr, br, bl] = rad;
  return (
    `M${x + tl} ${y}H${x + s - tr}A${tr} ${tr} 0 0 1 ${x + s} ${y + tr}` +
    `V${y + s - br}A${br} ${br} 0 0 1 ${x + s - br} ${y + s}` +
    `H${x + bl}A${bl} ${bl} 0 0 1 ${x} ${y + s - bl}` +
    `V${y + tl}A${tl} ${tl} 0 0 1 ${x + tl} ${y}Z`
  );
}

export function LogoMark({
  size = 40,
  tone = "dark",
  title = "Catalogix",
  className = "",
}) {
  const t = TONES[tone] || TONES.dark;
  const centre = OFF + PITCH + CELL / 2;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role={title ? "img" : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
      className={className}
    >
      {t.tile && <rect width="64" height="64" rx="16" fill={t.tile} />}
      {C_CELLS.map(([c, r]) => (
        <path key={`${c}${r}`} d={cellPath(c, r)} fill={t.ink} />
      ))}
      <circle cx={centre} cy={centre} r={CELL / 2} fill={t.dot} />
    </svg>
  );
}

export default function Logo({
  variant = "full",
  size = 40,
  tone = "dark",
  className = "",
}) {
  if (variant === "mark") {
    return <LogoMark size={size} tone={tone} className={className} />;
  }

  const t = TONES[tone] || TONES.dark;

  return (
    <span
      className={className}
      style={{ display: "inline-flex", alignItems: "center", gap: size * 0.28 }}
    >
      <LogoMark size={size} tone={tone} title="" />
      <span
        style={{
          fontFamily: "'Fraunces', Georgia, serif",
          fontWeight: 600,
          fontSize: size * 0.68,
          letterSpacing: "-0.01em",
          lineHeight: 1,
          color: t.text,
        }}
      >
        Catalogix
      </span>
    </span>
  );
}
