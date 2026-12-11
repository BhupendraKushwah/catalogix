import { useEffect, useState } from "react";

/*
  Catalogix loader
  Idea: a tiny QR code that keeps assembling itself.
  The three corner "eyes" stay fixed, the data modules pop in as a diagonal wave.

  Fonts (add once in index.html):
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Inter:wght@400&display=swap" rel="stylesheet" />
*/

const GRID = 7;
const EYES = [
  [0, 0],
  [0, 4],
  [4, 0],
];

const CELLS = [];
for (let r = 0; r < GRID; r++) {
  for (let c = 0; c < GRID; c++) {
    const eye = EYES.find(
      ([er, ec]) => r >= er && r < er + 3 && c >= ec && c < ec + 3,
    );
    if (eye) {
      const isCenter = r === eye[0] + 1 && c === eye[1] + 1;
      CELLS.push({ key: `${r}-${c}`, cls: isCenter ? "cx-eye" : "cx-ring" });
    } else {
      CELLS.push({
        key: `${r}-${c}`,
        cls: `cx-data ${(r * GRID + c) % 3 === 0 ? "cx-coral" : "cx-plum"}`,
        delay: (r + c) * 90,
      });
    }
  }
}

const CSS = `
.cx-loader{--cx-plum:#3B1D4A;--cx-coral:#FF6B57;--cx-blush:#FFF6F3;--cx-soft:#6E5479}
.cx-screen{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;background:var(--cx-blush)}
.cx-grid{display:grid;grid-template-columns:repeat(${GRID},var(--cx-cell));gap:var(--cx-gap)}
.cx-cell{width:var(--cx-cell);height:var(--cx-cell);border-radius:calc(var(--cx-cell)*.22)}
.cx-ring{background:var(--cx-plum)}
.cx-eye{background:var(--cx-coral)}
.cx-plum{background:var(--cx-plum)}
.cx-coral{background:var(--cx-coral)}
.cx-data{opacity:0;animation:cx-assemble 1.8s cubic-bezier(.3,.7,.2,1) infinite both;animation-delay:var(--cx-d,0ms)}
@keyframes cx-assemble{0%{opacity:0;transform:scale(.2)}25%,70%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.2)}}
.cx-text{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center}
.cx-word{margin:0;font-family:'Fraunces',Georgia,serif;font-weight:600;font-size:28px;letter-spacing:-.01em;color:var(--cx-plum)}
.cx-label{margin:0;font-family:'Inter',system-ui,sans-serif;font-size:14px;color:var(--cx-soft)}
.cx-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.cx-inline{display:inline-flex;vertical-align:middle}
.cx-sp{display:inline-grid;grid-template-columns:repeat(3,var(--sp-cell));gap:var(--sp-gap);line-height:0}
.cx-sp[data-tone="brand"]{--sp-ring:var(--cx-plum);--sp-dot:var(--cx-coral)}
.cx-sp[data-tone="light"]{--sp-ring:var(--cx-blush);--sp-dot:var(--cx-blush)}
.cx-sp[data-tone="current"]{--sp-ring:currentColor;--sp-dot:currentColor}
.cx-sp i{display:block;width:var(--sp-cell);height:var(--sp-cell);border-radius:calc(var(--sp-cell)*.25);background:var(--sp-ring);animation:cx-chase 1s linear infinite;animation-delay:var(--sp-d,0ms)}
.cx-sp i.cx-sp-dot{background:var(--sp-dot);animation:none}
@keyframes cx-chase{0%{opacity:1;transform:scale(1)}55%,100%{opacity:.2;transform:scale(.7)}}
@keyframes cx-fade{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){.cx-data{animation:none;opacity:1;transform:none}.cx-sp i:not(.cx-sp-dot){animation:cx-fade 1.6s ease-in-out infinite;animation-delay:0ms;transform:none}}
`;

function QRGrid({ size }) {
  const unit = size / (GRID + (GRID - 1) * 0.3);
  const style = { "--cx-cell": `${unit}px`, "--cx-gap": `${unit * 0.3}px` };

  return (
    <div className="cx-grid" style={style} aria-hidden="true">
      {CELLS.map(({ key, cls, delay }) => (
        <span
          key={key}
          className={`cx-cell ${cls}`}
          style={delay !== undefined ? { "--cx-d": `${delay}ms` } : undefined}
        />
      ))}
    </div>
  );
}

/**
 * Full-page loader (route change, first load, auth check).
 * delay: ms to wait before showing, so fast loads don't flash the loader.
 */
export default function Loader({
  fullScreen = true,
  label = "Getting your catalog ready",
  delay = 0,
}) {
  const [visible, setVisible] = useState(delay === 0);

  useEffect(() => {
    if (delay === 0) return undefined;
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  if (!visible) return null;

  return (
    <div
      className={`cx-loader ${fullScreen ? "cx-screen" : ""}`}
      role="status"
      aria-live="polite"
    >
      <style>{CSS}</style>
      <QRGrid size={122} />
      <div className="cx-text">
        <p className="cx-word">Catalogix</p>
        <p className="cx-label">{label}</p>
      </div>
    </div>
  );
}

const RING = ["0-0", "0-1", "0-2", "1-2", "2-2", "2-1", "2-0", "1-0"];

/**
 * Small inline spinner for buttons, tables and cards.
 * A 3x3 module grid: the ring chases clockwise around a steady centre dot.
 * Big enough modules to stay readable even at 16-20px.
 *
 * tone="brand"   plum ring + coral dot (on blush / white backgrounds)
 * tone="light"   blush ring + dot      (on coral or plum buttons)
 * tone="current" uses the text colour  (inherits from the button)
 *
 * Example:
 * <button disabled={saving}>{saving ? <QRSpinner size={20} tone="light" /> : "Save changes"}</button>
 */
export function QRSpinner({ size = 24, tone = "brand", label = "Loading" }) {
  const cell = size / 3.5;
  const style = { "--sp-cell": `${cell}px`, "--sp-gap": `${cell * 0.25}px` };
  const cells = [];

  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const key = `${r}-${c}`;
      const idx = RING.indexOf(key);
      cells.push(
        idx === -1 ? (
          <i key={key} className="cx-sp-dot" />
        ) : (
          <i key={key} style={{ "--sp-d": `${idx * 125 - 1000}ms` }} />
        ),
      );
    }
  }

  return (
    <span className="cx-loader cx-inline" role="status">
      <style>{CSS}</style>
      <span className="cx-sp" data-tone={tone} style={style} aria-hidden="true">
        {cells}
      </span>
      <span className="cx-sr">{label}</span>
    </span>
  );
}
