import { createContext, useContext } from "react";
import { content } from "../lib/content";

export const EditCtx = createContext({ edit: false });
export const fontHref = (f) => "https://fonts.googleapis.com/css?family=" + encodeURIComponent(f).replace(/%20/g, "+") + ":300,400,500,600,700&display=swap";

export function textStyle(s) {
  if (!s) return undefined;
  const o = {};
  if (s.font) o.fontFamily = "'" + s.font + "', 'Noto Serif Malayalam', 'Noto Sans Malayalam', serif";
  if (s.size) o.fontSize = "clamp(" + Math.round(s.size * 0.5) + "px, " + (s.size / 10.24).toFixed(2) + "vw, " + s.size + "px)";
  if (s.weight) o.fontWeight = s.weight;
  if (s.color) o.color = s.color;
  if (s.ls !== undefined && s.ls !== "") o.letterSpacing = s.ls + "px";
  if (s.lh) o.lineHeight = s.lh;
  return o;
}

// Wraps a piece of text. On the public site it renders exactly the same element as before.
// In the editor it becomes click-to-edit.
export function T({ id, as: As = "span", className, children }) {
  const ctx = useContext(EditCtx);
  const ov = ctx.edit ? ctx.ov : content.ov;
  const text = ov && ov.text && ov.text[id] !== undefined ? ov.text[id] : children;
  const style = textStyle(ov && ov.style && ov.style[id]);
  if (!ctx.edit) return <As className={className} style={style}>{text}</As>;
  return (
    <As
      data-ed={id}
      className={(className || "") + " ed-t" + (ctx.sel === id ? " ed-sel" : "")}
      style={style}
      contentEditable
      suppressContentEditableWarning
      spellCheck={false}
      onFocus={() => ctx.select(id)}
      onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); e.currentTarget.blur(); } }}
      onBlur={(e) => { const v = e.currentTarget.innerText.replace(/\n+$/, ""); if (v !== String(text)) ctx.setText(id, v); }}
    >{text}</As>
  );
}
