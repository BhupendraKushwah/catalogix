import { useEffect, useState } from "react";
import { LogoMark } from "@/components/common/Logo";

/*
  Dikhavo loader

  <Loader />                       full-page (route change, first load, auth check)
  <Loader fullScreen={false} />    inside a card or section
  <Loader delay={200} />           wait 200ms first, so fast loads never flash
  <QRSpinner size={20} tone="light" />   small spinner for buttons, rows, cards

  Full-page: the D mark with a coral scan line sweeping over it.
  Spinner: one rounded cell that morphs square -> circle while turning,
  with the coral scan dot in the middle.

  Fonts (add once in index.html):
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Inter:wght@400&display=swap" rel="stylesheet" />
*/

const CSS = `
.dk-loader{--dk-plum:#3B1D4A;--dk-coral:#FF6B57;--dk-blush:#FFF6F3;--dk-soft:#6E5A74}
.dk-screen{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;background:var(--dk-blush)}
.dk-block{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:32px}
.dk-mark{position:relative;width:var(--dk-sz);height:var(--dk-sz)}
.dk-mark svg{display:block}
.dk-scan{position:absolute;left:14%;right:14%;top:17%;height:max(2px,calc(var(--dk-sz)*.03));border-radius:2px;background:var(--dk-coral);animation:dk-scan 1.8s ease-in-out infinite;will-change:transform}
.dk-text{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center}
.dk-word{margin:0;font-family:'Fraunces',Georgia,serif;font-weight:600;font-size:28px;letter-spacing:-.01em;color:var(--dk-plum)}
.dk-label{margin:0;font-family:'Inter',system-ui,sans-serif;font-size:14px;color:var(--dk-soft)}
.dk-sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.dk-sp{display:inline-flex;align-items:center;vertical-align:middle}
.dk-lbl{font:inherit;color:inherit;line-height:1.3;white-space:nowrap}
.dk-sp[data-tone="brand"]{--dk-ink:#3B1D4A;--dk-dot:#FF6B57}
.dk-sp[data-tone="light"]{--dk-ink:#FFF6F3;--dk-dot:#3B1D4A}
.dk-sp[data-tone="current"]{--dk-ink:currentColor}
.dk-cell{display:flex;align-items:center;justify-content:center;width:var(--dk-c);height:var(--dk-c);background:var(--dk-ink);border-radius:20%;animation:dk-morph 1.4s ease-in-out infinite}
.dk-cell i{display:block;width:var(--dk-d);height:var(--dk-d);border-radius:50%;background:var(--dk-dot)}
.dk-sp[data-tone="current"] .dk-cell{-webkit-mask:radial-gradient(circle at 50% 50%,transparent calc(var(--dk-d)/2),#000 calc(var(--dk-d)/2 + .5px));mask:radial-gradient(circle at 50% 50%,transparent calc(var(--dk-d)/2),#000 calc(var(--dk-d)/2 + .5px))}
.dk-sp[data-tone="current"] .dk-cell i{display:none}
@keyframes dk-scan{0%,100%{transform:translateY(0)}50%{transform:translateY(calc(var(--dk-sz)*.62))}}
@keyframes dk-morph{0%{border-radius:20%;transform:rotate(0)}50%{border-radius:50%;transform:rotate(90deg)}100%{border-radius:20%;transform:rotate(180deg)}}
@keyframes dk-fade{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){
.dk-scan{animation:dk-fade 1.6s ease-in-out infinite;transform:translateY(calc(var(--dk-sz)*.31))}
.dk-cell{animation:dk-fade 1.6s ease-in-out infinite;border-radius:20%;transform:none}
}
`;

// Inject the CSS once, instead of one <style> tag per loader/spinner.
function ensureStyles() {
  if (typeof document === "undefined") return;
  if (document.getElementById("dk-loader-css")) return;
  const el = document.createElement("style");
  el.id = "dk-loader-css";
  el.textContent = CSS;
  document.head.appendChild(el);
}

/**
 * Full-page loader.
 * delay: ms to wait before showing, so fast loads don't flash the loader.
 */
export default function Loader({
  fullScreen = true,
  label = "Getting your catalog ready",
  delay = 0,
  size = 96,
}) {
  ensureStyles();
  const [visible, setVisible] = useState(delay === 0);

  useEffect(() => {
    if (delay === 0) return undefined;
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  if (!visible) return null;

  return (
    <div
      className={`dk-loader ${fullScreen ? "dk-screen" : "dk-block"}`}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="dk-mark" style={{ "--dk-sz": `${size}px` }}>
        <LogoMark size={size} tone="bare" title="" />
        <span className="dk-scan" aria-hidden="true" />
      </div>
      <div className="dk-text">
        <p className="dk-word">Dikhavo</p>
        <p className="dk-label">{label}</p>
      </div>
    </div>
  );
}

/**
 * Small inline spinner for buttons, tables and cards.
 *
 * tone="brand"    plum cell + coral dot   (on blush, white or coral backgrounds)
 * tone="light"    blush cell + plum dot   (on plum buttons)
 * tone="current"  uses the text colour, dot is cut out (inherits from the button)
 *
 * label      text shown next to the spinner, in the parent's text colour
 * showLabel  defaults to true when label is given; pass false to keep it
 *            for screen readers only. With no label, "Loading" is read aloud
 *            but not shown.
 *
 * Examples:
 * <button disabled={saving}>
 *   {saving ? <QRSpinner size={20} tone="light" /> : "Save changes"}
 * </button>
 *
 * <QRSpinner size={18} tone="light" label="Loading shop" />
 */
export function QRSpinner({ size = 24, tone = "brand", label }) {
  ensureStyles();
  const style = {
    "--dk-c": `${size * 0.83}px`,
    "--dk-d": `${size * 0.29}px`,
  };

  return (
    <span
      className="dk-loader dk-sp"
      data-tone={tone}
      style={{ gap: `${size * 0.4}px` }}
      role="status"
    >
      <span className="dk-cell" style={style} aria-hidden="true">
        <i />
      </span>
      <span className={label ? "dk-lbl" : "dk-sr"}>{label ?? "Loading"}</span>
    </span>
  );
}

export const Spinner = QRSpinner;
