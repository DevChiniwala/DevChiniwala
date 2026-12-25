// The control-room kit: framed panels, mono type, pulses and states. No dependencies.
// Type is drawn as outlines (JetBrains Mono, OFL) so it looks the same on every machine.
import { readFileSync } from "node:fs";

const fonts = JSON.parse(readFileSync(new URL("./glyphs.json", import.meta.url), "utf8"));
for (const f of Object.values(fonts)) f["→"] = [600, "M10 320h410l-150 -150l64 -64l260 260l-260 260l-64 -64l150 -150h-410z"];
export const W = 880;
export const C = {
  void: "#070A10", panel: "#0B1019", raised: "#101826", line: "#22303F", ink: "#F4F9FD", soft: "#9DB0C4", dim: "#7389A0",
  cyan: "#00E5FF", ice: "#A6F6FF", red: "#FF5468", amber: "#FFC857", green: "#4BE3A4", violet: "#9D8CFF",
};
export const n1 = (v) => String(Math.round(v * 10) / 10);
const esc = (v) => String(v).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

export const width = (s, size, font = "r", track = 0) => [...String(s)].length * (size * 0.6 + track) - track;

// `skip` starts every loop that many seconds in, so a card is never empty when it scrolls into view.
export function sheet(height, title, desc, skip = 0) {
  const used = new Map();
  const self = {
    defs: "", css: "", height,
    // Text. `font`: r regular, b bold, x extra bold.
    t(string, x, y, size, { font = "r", fill = C.ink, anchor = "start", track = 0, cls = "" } = {}) {
      const w = width(string, size, font, track), k = size / 1000, left = anchor === "middle" ? x - w / 2 : anchor === "end" ? x - w : x;
      let pen = 0, body = "";
      for (const raw of String(string)) {
        const ch = fonts[font][raw] ? raw : "?", [advance, outline] = fonts[font][ch];
        if (outline) { const id = font + ch.codePointAt(0).toString(36); used.set(id, outline); body += `<use href="#${id}" x="${Math.round(pen)}"/>`; }
        pen += advance + track / k;
      }
      return `<g${cls ? ` class="${cls}"` : ""} transform="translate(${n1(left)} ${n1(y)})scale(${+k.toFixed(4)} ${-k.toFixed(4)})" fill="${fill}">${body}</g>`;
    },
    // A dot of light that travels along a path during [from, to] seconds of a loop.
    // Its tail is drawn on the path itself, so it bends with the wire.
    pulse(path, { loop, from, to, tone = C.cyan, r = 4.5, tail = 150 }) {
      const id = `p${self.count += 1}`, a = ((from / loop) * 100).toFixed(2), b = ((to / loop) * 100).toFixed(2), up = (+a + 0.6).toFixed(2), down = (+b - 0.6).toFixed(2);
      const run = (name, start, end) => `@keyframes ${name}{0%,${a}%{${start};opacity:0}${up}%{opacity:1}${down}%{opacity:1}${b}%,100%{${end};opacity:0}}`;
      self.css += `.${id}{offset-path:path("${path}");opacity:0;animation:${id} ${loop}s linear infinite}${run(id, "offset-distance:0%", "offset-distance:100%")}.${id}t{opacity:0;animation:${id}t ${loop}s linear infinite}${run(`${id}t`, `stroke-dashoffset:${tail}`, `stroke-dashoffset:${tail - 1000}`)}`;
      return `<path class="${id}t" d="${path}" pathLength="1000" fill="none" stroke="${tone}" stroke-opacity=".75" stroke-width="${n1(r * 0.72)}" stroke-linecap="round" stroke-dasharray="${tail} 2000"/><g class="${id}"><circle r="${n1(r * 2.3)}" fill="${tone}" fill-opacity=".22"/><circle r="${r}" fill="#fff"/></g>`;
    },
    // Visible only during [from, to] seconds of a loop.
    during(markup, { loop, from, to, rest = 0 }) {
      const id = `s${self.count += 1}`, a = (from / loop) * 100, b = (to / loop) * 100, f = (v) => Math.min(100, Math.max(0, v)).toFixed(2);
      const head = a > 0 ? `0%,${f(a)}%{opacity:0}${f(a + 1.2)}%` : "0%", tail = b < 100 ? `${f(b - 1.2)}%{opacity:1}${f(b)}%,100%{opacity:0}` : "100%{opacity:1}";
      self.css += `.${id}{opacity:${rest};animation:${id} ${loop}s linear infinite}@keyframes ${id}{${head},${tail}}`;
      return `<g class="${id}">${markup}</g>`;
    },
    count: 0,
    render(body) {
      const glyphs = [...used].map(([id, d]) => `<path id="${id}" d="${d}"/>`).join("");
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${self.height}" width="${W}" height="${self.height}" role="img" aria-labelledby="title desc">
<title id="title">${esc(title)}</title>
<desc id="desc">${esc(desc)}</desc>
<defs>${glyphs}${self.defs}</defs>
<style>${self.css}${skip ? `*{animation-delay:-${skip}s!important}` : ""}@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>
${body}
</svg>
`;
    },
  };
  return self;
}

// The frame every panel shares: grid, slow light sweep, corner brackets, header rail.
// `meta` is the small print beside the title: version, licence, status.
export function frame(a, { left, right, meta, tone = C.cyan, state = tone, glow = "72% 45%" }) {
  const H = a.height, [gx, gy] = glow.split(" ");
  a.defs += `<pattern id="grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="#8FB3CC" stroke-opacity=".055"/></pattern>`
    + `<linearGradient id="bg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#0C1320"/><stop offset="1" stop-color="${C.void}"/></linearGradient>`
    + `<radialGradient id="glow" cx="${gx}" cy="${gy}" r=".55"><stop offset="0" stop-color="${tone}" stop-opacity=".15"/><stop offset="1" stop-color="${tone}" stop-opacity="0"/></radialGradient>`
    + `<linearGradient id="sweep"><stop offset="0" stop-color="${tone}" stop-opacity="0"/><stop offset=".8" stop-color="${tone}" stop-opacity=".06"/><stop offset="1" stop-color="${tone}" stop-opacity="0"/></linearGradient><clipPath id="in"><rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="8"/></clipPath>`;
  a.css += `.sweep{animation:sweep 11s linear infinite}@keyframes sweep{from{transform:translateX(-240px)}to{transform:translateX(1200px)}}.live{animation:live 2s ease-in-out infinite}@keyframes live{0%,100%{opacity:.35}50%{opacity:1}}`;
  const b = 20, corner = `M8 ${8 + b}V8H${8 + b}M${W - 8 - b} 8H${W - 8}V${8 + b}M8 ${H - 8 - b}V${H - 8}H${8 + b}M${W - 8 - b} ${H - 8}H${W - 8}V${H - 8 - b}`;
  const rail = left ? `<path d="M1 46H${W - 1}" stroke="${tone}" stroke-opacity=".22"/>${a.t(left, 28, 31, 15, { font: "b", fill: C.soft, track: 2 })}${meta ? a.t(meta, 28 + width(left, 15, "b", 2) + 22, 31, 14, { fill: C.dim }) : ""}${right ? `<circle class="live" cx="${n1(W - 40 - width(right, 15, "b", 1))}" cy="26" r="5" fill="${state}"/>${a.t(right, W - 24, 31, 15, { font: "b", fill: state, anchor: "end", track: 1 })}` : ""}` : "";
  return `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="8" fill="url(#bg)"/><g clip-path="url(#in)"><rect width="${W}" height="${H}" fill="url(#grid)"/><rect width="${W}" height="${H}" fill="url(#glow)"/><rect class="sweep" x="0" y="0" width="240" height="${H}" fill="url(#sweep)"/></g><rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="8" fill="none" stroke="${tone}" stroke-opacity=".38" stroke-width="1.5"/><path d="${corner}" fill="none" stroke="${tone}" stroke-width="2.4"/>${rail}`;
}

// Four named parts in a row, wired together. Light walks through them in turn.
export function strip(a, y, parts, { loop, tone = C.cyan, h = 50, start = 0, mark } = {}) {
  const gap = 12, w = (W - 52 - gap * (parts.length - 1)) / parts.length, step = loop / parts.length;
  return parts.map(([name, note], i) => {
    const x = 28 + i * (w + gap), on = { loop, from: (start + i * step) % loop, to: ((start + i * step) % loop) + step };
    const words = (f, g) => a.t(name, x + 14, y + 21, 14.5, { font: "b", fill: f, track: 0.2 }) + a.t(note, x + 14, y + 40, 14, { fill: g });
    return (i ? wire(`M${n1(x - gap)} ${y + h / 2}h${gap}`, tone, 0.6) : "") + box(n1(x), y, n1(w), h, { tone, op: 0.32 }) + words(C.soft, C.dim)
      + a.during(lit(n1(x), y, n1(w), h, tone) + words(C.ink, C.soft) + (mark ? tick(n1(x + w - 28), y + 26, C.green, 0.9) : ""), on);
  }).join("");
}

// The stack rail along the bottom of a project card.
export function rail(a, items, tone = C.cyan) {
  const y = a.height - 44, gap = 26, total = items.reduce((s, i) => s + width(i, 15.5, "b"), 0);
  let x = 116, out = `<rect x="1" y="${y}" width="${W - 2}" height="43" fill="${C.void}" fill-opacity=".72"/><path d="M1 ${y}H${W - 1}" stroke="${tone}" stroke-opacity=".22"/>${a.t("STACK", 28, y + 28, 15, { font: "b", fill: tone, track: 2 })}`;
  const space = Math.min(gap, (W - 28 - x - total) / Math.max(1, items.length - 1));
  items.forEach((item, i) => { if (i) out += `<circle cx="${n1(x - space / 2)}" cy="${y + 22}" r="2.2" fill="${tone}"/>`; out += a.t(item, x, y + 28, 15.5, { font: "b" }); x += width(item, 15.5, "b") + space; });
  return out;
}

export const box = (x, y, w, h, { tone = C.cyan, fill = C.void, op = 0.5, r = 7, sw = 1.6 } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${tone}" stroke-opacity="${op}" stroke-width="${sw}"/>`;
export const lit = (x, y, w, h, tone, r = 7) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${tone}" fill-opacity=".16" stroke="${tone}" stroke-width="2.4"/>`;
export const wire = (d, tone = C.cyan, op = 0.32) => `<path d="${d}" fill="none" stroke="${tone}" stroke-opacity="${op}" stroke-width="2"/>`;
export const tick = (x, y, tone = C.green, s = 1) => `<path d="M${x} ${y}l${5 * s} ${6 * s}l${11 * s} ${-13 * s}" fill="none" stroke="${tone}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`;
export const cross = (x, y, tone = C.red, s = 7) => `<path d="M${x - s} ${y - s}L${x + s} ${y + s}M${x + s} ${y - s}L${x - s} ${y + s}" stroke="${tone}" stroke-width="3.2" stroke-linecap="round"/>`;
export const hex = (x, y, r) => `M${[0, 1, 2, 3, 4, 5].map((i) => { const q = (Math.PI / 3) * i; return `${n1(x + r * Math.cos(q))} ${n1(y + r * Math.sin(q))}`; }).join("L")}Z`;
export const heading = (a, name, lines, { y = 104, size = 38, tone = C.cyan, body = [] } = {}) =>
  a.t(name, 28, y, size, { font: "x", track: 1 }) + lines.map((l, i) => a.t(l, 29, y + 34 + i * 25, 18, { font: "b", fill: tone })).join("")
  + body.map((l, i) => a.t(l, 29, y + 44 + lines.length * 25 + i * 23, 15.5, { fill: C.soft })).join("");
