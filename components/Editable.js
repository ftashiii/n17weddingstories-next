import { createContext, useContext } from "react";
import { content } from "../lib/content";

export const EditCtx = createContext({ edit: false });
export const fontHref = (f) => "https://fonts.googleapis.com/css?family=" + encodeURIComponent(f).replace(/%20/g, "+") + ":300,400,500,600,700&display=swap";

export function textStyle(s, p) {
  const o = {};
  if (s) {
    if (s.font) o.fontFamily = "'" + s.font + "', 'Noto Serif Malayalam', 'Noto Sans Malayalam', serif";
    if (s.size) o.fontSize = "clamp(" + Math.round(s.size * 0.5) + "px, " + (s.size / 10.24).toFixed(2) + "vw, " + s.size + "px)";
    if (s.weight) o.fontWeight = s.weight;
    if (s.color) o.color = s.color;
    if (s.ls !== undefined && s.ls !== "") o.letterSpacing = s.ls + "px";
    if (s.lh) o.lineHeight = s.lh;
  }
  if (p && (p.x || p.y || (p.s && p.s !== 1))) {
    o.transform = "translate(calc(var(--u) * " + (p.x || 0) + "), calc(var(--u) * " + (p.y || 0) + ")) scale(" + (p.s || 1) + ")";
    o.display = "inline-block";
  }
  return Object.keys(o).length ? o : undefined;
}

// Wraps a piece of text. On the public site it renders the same element as before.
// In the editor it is click-to-edit, and double-click lets you drag it.
export function T({ id, as: As = "span", className, children }) {
  const ctx = useContext(EditCtx);
  const ov = ctx.edit ? ctx.ov : content.ov;
  const text = ov && ov.text && ov.text[id] !== undefined ? ov.text[id] : children;
  const pos = ov && ov.pos && ov.pos[id];
  const style = textStyle(ov && ov.style && ov.style[id], pos);
  if (!ctx.edit) return <As className={className} style={style}>{text}</As>;
  const moving = ctx.move === id;
  const startDrag = (e) => {
    if (!moving) return;
    e.preventDefault();
    const el = e.currentTarget;
    el.setPointerCapture(e.pointerId);
    const p0 = { x: 0, y: 0, s: 1, ...(pos || {}) };
    const sx = e.clientX, sy = e.clientY, u = ctx.unit || 1;
    ctx.dragStart();
    const mv = (ev) => ctx.dragTo(id, { ...p0, x: Math.round(p0.x + (ev.clientX - sx) / u), y: Math.round(p0.y + (ev.clientY - sy) / u) });
    const up = () => { el.removeEventListener("pointermove", mv); el.removeEventListener("pointerup", up); ctx.dragEnd(); };
    el.addEventListener("pointermove", mv);
    el.addEventListener("pointerup", up);
  };
  return (
    <As
      data-ed={id}
      className={(className || "") + " ed-t" + (ctx.sel === id ? " ed-sel" : "") + (moving ? " ed-move" : "")}
      style={moving ? { ...(style || {}), cursor: "move", userSelect: "none", touchAction: "none" } : style}
      contentEditable={!moving}
      suppressContentEditableWarning
      spellCheck={false}
      onFocus={() => ctx.select(id)}
      onDoubleClick={(e) => { e.preventDefault(); ctx.select(id); ctx.setMove(moving ? null : id); }}
      onPointerDown={startDrag}
      onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); e.currentTarget.blur(); } }}
      onBlur={(e) => { if (moving) return; const v = e.currentTarget.innerText.replace(/\n+$/, ""); if (v !== String(text)) ctx.setText(id, v); }}
    >{text}</As>
  );
}
