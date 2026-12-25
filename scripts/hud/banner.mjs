// The banner: a nameplate over a running machine. One small model in the middle,
// and around it the ten things I work on, each with its own live readout.
import { C, W, cross, frame, n1, sheet, tick, width } from "./kit.mjs";

const H = 532, L = 20, GOLD = "#FFC45C"; // the model feeds one area every two seconds
const MW = 157, MH = 92, TOP = 222, GAP = 66, BUS = TOP + MH + GAP / 2, CORE = W / 2, FIT = 0.885;
const COLS = [28, 194.75, 361.5, 528.25, 695];


const trophy = (x, y, tone) => `<g transform="translate(${x} ${y})" fill="none" stroke="${tone}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M-6 -9H6V-3A6 6 0 0 1 -6 -3Z" fill="${tone}" fill-opacity=".25"/><path d="M-6 -7H-10A4 4 0 0 0 -6 -1.5M6 -7H10A4 4 0 0 1 6 -1.5M0 3V6.5M-4.5 8.5H4.5"/></g>`;

// Readouts are drawn in a 161 x 56 window with (0, 0) at its top left.
const readouts = {
  // Facts on a line. New ones link back to what they replaced.
  MEMORY(a, x, y) {
    const base = y + 50, at = (i) => x + 8 + i * 18.1, links = [[0, 3], [1, 5], [2, 6], [4, 7], [5, 8], [3, 8]];
    return `<path d="M${x} ${base}H${x + 161}" stroke="${C.line}" stroke-width="2"/>` + links.map(([p, q], i) => { const r = (at(q) - at(p)) / 2, now = q > 6, d = `M${n1(at(p))} ${base}A${n1(r)} ${n1(Math.min(46, r * 1.05))} 0 0 1 ${n1(at(q))} ${base}`; return `<path d="${d}" fill="none" stroke="${now ? C.cyan : C.violet}" stroke-opacity="${now ? 0.8 : 0.55}" stroke-width="1.8"/>` + (i % 2 ? "" : a.pulse(d, { loop: 4, from: i * 0.6, to: i * 0.6 + 1.4, r: 2.8 })); }).join("")
      + [...Array(9).keys()].map((i) => `<circle cx="${n1(at(i))}" cy="${base}" r="${i > 6 ? 5 : 4}" fill="${i > 6 ? C.ice : C.void}" stroke="${i > 6 ? C.cyan : C.violet}" stroke-width="2"/>`).join("");
  },
  // A test run: every square is one case.
  EVALS(a, x, y) {
    a.css += `.ev{animation:ev 7s steps(1) infinite}@keyframes ev{0%{opacity:1}88%,100%{opacity:0}}`;
    const fails = new Set([9, 22]); let out = "";
    for (let i = 0; i < 33; i += 1) { const cx = x + 1 + (i % 11) * 14.6, cy = y + 8 + Math.floor(i / 11) * 16, t = 0.4 + i * 0.1; out += `<rect x="${n1(cx)}" y="${cy}" width="11.5" height="11.5" rx="2.5" fill="#152431"/><rect class="ev" x="${n1(cx)}" y="${cy}" width="11.5" height="11.5" rx="2.5" fill="${fails.has(i) ? C.red : i % 4 ? "#22B98A" : C.green}" style="animation-delay:${n1(t - 7)}s"/>`; }
    return out;
  },
  // One planner, three workers, one answer.
  AGENTS(a, x, y) {
    const s = [x + 12, y + 30], e = [x + 149, y + 30], mid = [10, 30, 50].map((v) => [x + 80, y + v]);
    const legs = mid.map(([mx, my]) => [`M${s[0]} ${s[1]}C${s[0] + 34} ${s[1]} ${mx - 34} ${my} ${mx} ${my}`, `M${mx} ${my}C${mx + 34} ${my} ${e[0] - 34} ${e[1]} ${e[0]} ${e[1]}`]);
    return legs.map(([p, q]) => `<path d="${p}${q}" fill="none" stroke="${C.cyan}" stroke-opacity=".42" stroke-width="1.8"/>`).join("")
      + legs.map(([p, q], i) => a.pulse(p, { loop: 4, from: 0.1, to: 1, r: 2.8 }) + a.pulse(q, { loop: 4, from: 1.5 + i * 0.35, to: 2.4 + i * 0.35, r: 2.8 })).join("")
      + mid.map(([mx, my]) => `<rect x="${mx - 9}" y="${my - 7}" width="18" height="14" rx="4" fill="${C.void}" stroke="${C.cyan}" stroke-width="2"/>`).join("") + mid.map(([mx, my], i) => a.during(`<rect x="${mx - 9}" y="${my - 7}" width="18" height="14" rx="4" fill="${C.cyan}"/>`, { loop: 4, from: 1, to: 1.6 + i * 0.35 })).join("")
      + `<circle cx="${s[0]}" cy="${s[1]}" r="9" fill="${C.void}" stroke="${C.ice}" stroke-width="2.2"/><circle cx="${s[0]}" cy="${s[1]}" r="3.5" fill="${C.ice}"/><circle cx="${e[0]}" cy="${e[1]}" r="9" fill="${C.void}" stroke="${C.green}" stroke-width="2.2"/>` + a.during(`<circle cx="${e[0]}" cy="${e[1]}" r="9" fill="${C.green}"/>`, { loop: 4, from: 3.1, to: 3.9 });
  },
  // Containers scale up with load, then settle.
  INFRA(a, x, y) {
    const boxes = [...Array(6).keys()].map((i) => { const bx = x + 1 + i * 27.3; const body = (on) => `<rect x="${n1(bx)}" y="${y + 8}" width="22" height="44" rx="4" fill="${on ? "#08303B" : C.void}" stroke="${C.cyan}" stroke-opacity="${on ? 1 : 0.28}" stroke-width="2"/>` + [0, 1, 2].map((k) => `<path d="M${n1(bx + 5)} ${y + 18 + k * 12}h7" stroke="${on ? C.ice : "#2B4257"}" stroke-width="2.2" stroke-linecap="round"/><circle${on ? ` class="live" style="animation-delay:-${n1((i * 0.7 + k * 0.45) % 2)}s"` : ""} cx="${n1(bx + 16.5)}" cy="${y + 18 + k * 12}" r="1.9" fill="${on ? C.green : "#2B4257"}"/>`).join(""); return body(false) + (i < 2 ? body(true) : a.during(body(true), { loop: 7, from: 0.5 + (i - 2) * 0.7, to: 6.8 - (i - 2) * 0.45 })); });
    return boxes.join("");
  },
  // A query lands in a space of points, and the nearest ones answer.
  RETRIEVAL(a, x, y) {
    const q = [x + 84, y + 31], pts = [[8, 14], [22, 40], [34, 20], [47, 48], [58, 12], [64, 34], [100, 16], [104, 42], [96, 50], [122, 28], [134, 10], [140, 46], [153, 24], [16, 54], [76, 52], [72, 10]], near = [5, 6, 7, 15, 14];
    a.css += `.qr{transform-box:fill-box;transform-origin:center;animation:qr 4s ease-out infinite}@keyframes qr{0%{transform:scale(.1);opacity:1}45%{transform:scale(1);opacity:.7}70%,100%{transform:scale(1.08);opacity:0}}`;
    return pts.map(([dx, dy]) => `<circle cx="${x + dx}" cy="${y + dy}" r="2.6" fill="#3C5A70"/>`).join("") + `<circle class="qr" cx="${q[0]}" cy="${q[1]}" r="27" fill="none" stroke="${C.cyan}" stroke-width="1.8"/>`
      + near.map((k, i) => { const [dx, dy] = pts[k]; return a.during(`<path d="M${q[0]} ${q[1]}L${x + dx} ${y + dy}" stroke="${C.cyan}" stroke-opacity=".8" stroke-width="1.8"/><circle cx="${x + dx}" cy="${y + dy}" r="4.5" fill="${C.ice}"/>`, { loop: 4, from: 1 + i * 0.18, to: 3.8 }); }).join("") + `<path d="M${q[0]} ${q[1] - 7}L${q[0] + 7} ${q[1]}L${q[0]} ${q[1] + 7}L${q[0] - 7} ${q[1]}Z" fill="#fff"/>`;
  },
  // Pieces packed into a fixed window until it is exactly full.
  CONTEXT(a, x, y) {
    const parts = [[0, 34, C.violet], [36, 22, C.cyan], [60, 40, "#4C9DFF"], [102, 18, C.cyan], [122, 34, C.violet]];
    a.css += parts.map((_, i) => `.cx${i}{animation:cx${i} 6s cubic-bezier(.3,0,.2,1) infinite}@keyframes cx${i}{0%,${6 + i * 9}%{transform:translateY(-24px);opacity:0}${16 + i * 9}%,90%{transform:none;opacity:1}100%{transform:none;opacity:0}}`).join("");
    return `<rect x="${x}" y="${y + 24}" width="161" height="28" rx="5" fill="${C.void}" stroke="${C.cyan}" stroke-opacity=".6" stroke-width="2"/>` + parts.map(([dx, w, t], i) => `<rect class="cx${i}" x="${x + 2.5 + dx}" y="${y + 28}" width="${w}" height="20" rx="3" fill="${t}" fill-opacity=".9"/>`).join("") + a.during(`<rect x="${x}" y="${y + 24}" width="161" height="28" rx="5" fill="none" stroke="${C.green}" stroke-width="2.6"/>`, { loop: 6, from: 3.4, to: 5.3 });
  },
  // Spans of one run under a moving playhead. The slow one stands out.
  TRACING(a, x, y) {
    const spans = [[0, 150, C.cyan], [14, 44, C.ice], [60, 66, C.red], [128, 24, C.ice]];
    a.css += `.ph{animation:ph 5s linear infinite}@keyframes ph{from{transform:translateX(0)}to{transform:translateX(161px)}}`;
    return spans.map(([dx, w, t], i) => `<rect x="${x + dx + 4}" y="${y + 7 + i * 12.5}" width="${w}" height="7.5" rx="3.7" fill="${t}" fill-opacity="${i === 0 ? 0.55 : 0.9}"/>`).join("") + `<g class="ph"><path d="M${x} ${y + 2}V${y + 56}" stroke="#fff" stroke-width="1.8"/><circle cx="${x}" cy="${y + 2}" r="3" fill="#fff"/></g>`;
  },
  // Everything has to get through the gate. Not everything does.
  GUARDRAILS(a, x, y) {
    const g = x + 88, lanes = [[14, false, 0], [30, true, 1.1], [46, false, 2.2]];
    return lanes.map(([dy]) => `<path d="M${x} ${y + dy}H${x + 161}" stroke="${C.line}" stroke-width="1.6" stroke-dasharray="3 6"/>`).join("") + `<rect x="${g - 4}" y="${y + 3}" width="8" height="54" rx="4" fill="#0C3440" stroke="${C.cyan}" stroke-width="2"/>`
      + lanes.map(([dy, bad, t]) => (bad ? a.pulse(`M${x} ${y + dy}H${g - 10}`, { loop: 4, from: t, to: t + 1, r: 3.6, tone: C.red }) + a.during(`<rect x="${g - 4}" y="${y + 3}" width="8" height="54" rx="4" fill="${C.red}"/>${cross(g - 20, y + dy, C.red, 5)}`, { loop: 4, from: t + 0.95, to: t + 2 }) : a.pulse(`M${x} ${y + dy}H${x + 161}`, { loop: 4, from: t, to: t + 1.8, r: 3.6, tone: C.green }))).join("");
  },
  // One port, many tools. Each one plugs in, answers and unplugs.
  MCP(a, x, y) {
    const hub = [x + 80, y + 30], tools = [[14, 12], [14, 48], [146, 12], [146, 48]];
    return tools.map(([dx, dy], i) => { const tx = x + dx, ty = y + dy, dir = dx < 80 ? 1 : -1, d = `M${tx + dir * 10} ${ty}H${tx + dir * 26}L${hub[0] - dir * 15} ${hub[1] + (dy < 30 ? -6 : 6)}`; return `<path d="${d}" fill="none" stroke="${C.cyan}" stroke-opacity=".4" stroke-width="1.8"/><rect x="${tx - 10}" y="${ty - 8}" width="20" height="16" rx="4" fill="${C.void}" stroke="${C.violet}" stroke-width="2"/>` + a.pulse(d, { loop: 4, from: i, to: i + 0.6, r: 2.8 }) + a.during(`<rect x="${tx - 10}" y="${ty - 8}" width="20" height="16" rx="4" fill="${C.violet}"/>`, { loop: 4, from: i, to: i + 0.9 }); }).join("") + `<rect x="${hub[0] - 15}" y="${hub[1] - 15}" width="30" height="30" rx="7" fill="#08303B" stroke="${C.cyan}" stroke-width="2.2"/><path d="M${hub[0] - 5} ${hub[1] - 6}v5M${hub[0] + 5} ${hub[1] - 6}v5M${hub[0] - 8} ${hub[1] - 1}h16v2a8 6 0 0 1-16 0zM${hub[0]} ${hub[1] + 7}v4" stroke="${C.ice}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  },
  // Someone is talking.
  VOICE(a, x, y) {
    a.css += `.vo{transform-box:fill-box;transform-origin:center;animation:vo 1.4s ease-in-out infinite alternate}@keyframes vo{from{transform:scaleY(.22)}to{transform:scaleY(1)}}`;
    return [...Array(20).keys()].map((i) => { const h = 14 + 38 * Math.abs(Math.sin(i * 0.72) * Math.cos(i * 0.31 + 0.4)); return `<rect class="vo" x="${n1(x + 2 + i * 8.1)}" y="${n1(y + 30 - h / 2)}" width="4.5" height="${n1(h)}" rx="2.2" fill="${i % 5 ? C.cyan : C.ice}" style="animation-delay:-${n1((i * 0.37) % 2.8)}s"/>`; }).join("");
  },
  // Jobs waiting on a clock, firing when the hand reaches them.
  SCHEDULING(a, x, y) {
    a.css += `.sc{animation:sc 6s linear infinite}@keyframes sc{from{transform:translateX(0)}to{transform:translateX(161px)}}`;
    const jobs = [[20, 14], [52, 30], [78, 46], [104, 14], [132, 30]];
    return [14, 30, 46].map((dy) => `<path d="M${x} ${y + dy}h161" stroke="${C.line}" stroke-width="1.6"/>`).join("") + jobs.map(([dx, dy]) => `<circle cx="${x + dx}" cy="${y + dy}" r="5" fill="${C.void}" stroke="${GOLD}" stroke-width="2"/>` + a.during(`<circle cx="${x + dx}" cy="${y + dy}" r="6" fill="${GOLD}"/>`, { loop: 6, from: (dx / 161) * 6, to: Math.min(6, (dx / 161) * 6 + 1.1) })).join("") + `<g class="sc"><path d="M${x} ${y + 3}v54" stroke="#fff" stroke-width="1.8"/></g>`;
  },
};

// The ten on show, top row then bottom row. Swap any name for another readout above and rebuild.
const AREAS = ["MEMORY", "EVALS", "AGENTS", "TRACING", "INFRA", "RETRIEVAL", "CONTEXT", "VOICE", "MCP", "GUARDRAILS"];

export function banner(line = "I BUILD WHAT AI RUNS ON.", names = AREAS) {
  const a = sheet(H, `Dev Chiniwala. ${line}`, `The name above a small glowing model. Light runs from the model into ten live panels: ${names.join(", ").toLowerCase()}. A badge reads 4x hackathons.`, 1);
  a.css += `.gleam{animation:gleam 8s ease-in-out infinite}@keyframes gleam{0%{transform:translateX(-260px)}60%,100%{transform:translateX(1000px)}}.glint{animation:live 3.2s ease-in-out infinite}`
    + `.spin{transform-box:view-box;transform-origin:${CORE}px ${BUS}px;animation:spin 9s linear infinite}.back{animation-direction:reverse;animation-duration:6s}@keyframes spin{to{transform:rotate(360deg)}}`
    + `.beat{transform-box:fill-box;transform-origin:center;animation:beat 2s ease-out infinite}@keyframes beat{0%{transform:scale(1.35)}35%,100%{transform:scale(1)}}.wave{transform-box:fill-box;transform-origin:center;animation:wave 2s ease-out infinite}@keyframes wave{0%{transform:scale(.6);opacity:.9}100%{transform:scale(2.5);opacity:0}}`;
  a.defs += `<linearGradient id="face" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#6FE9FF"/><stop offset=".62" stop-color="#fff"/></linearGradient><linearGradient id="gl"><stop offset="0" stop-color="${C.cyan}" stop-opacity="0"/><stop offset=".5" stop-color="${C.cyan}"/><stop offset="1" stop-color="${C.cyan}" stop-opacity="0"/></linearGradient>`
    + `<filter id="soft" x="-10%" y="-60%" width="120%" height="220%"><feGaussianBlur stdDeviation="14"/></filter><radialGradient id="hot"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="${C.ice}"/><stop offset="1" stop-color="#0891B2"/></radialGradient><radialGradient id="aura"><stop offset="0" stop-color="${C.cyan}" stop-opacity=".42"/><stop offset="1" stop-color="${C.cyan}" stop-opacity="0"/></radialGradient>`;

  const word = (fill) => a.t("DEV CHINIWALA", CORE, 143, 98, { font: "x", track: 4.9, anchor: "middle", fill });
  a.defs += `<mask id="nm" maskUnits="userSpaceOnUse" x="0" y="56" width="${W}" height="100">${word("#fff")}</mask>`;
  const lw = width(line, 21, "b", 1), motto = ["I don’t treat the model as the product.", "I build the systems around it."];
  const title = `<g filter="url(#soft)" opacity=".5">${word(C.cyan)}</g>${word("url(#face)")}<g mask="url(#nm)"><rect class="gleam" x="0" y="56" width="220" height="100" fill="url(#gl)" fill-opacity=".85"/></g>
${a.t(line, 30, 187, 21, { font: "b", fill: C.cyan, track: 1 })}${a.t(motto[0], W - 30, 177, 15.5, { fill: C.soft, anchor: "end" })}${a.t(motto[1], W - 30, 199, 15.5, { font: "b", anchor: "end" })}`;

  // The backplane: a bus runs out from the model, between the two rows.
  let wires = "", feeds = "", modules = "";
  names.forEach((name, i) => {
    const col = i % 5, upper = i < 5, x = COLS[col], y = upper ? TOP : TOP + MH + GAP, mx = x + MW / 2, tone = C.cyan, dir = Math.sign(col - 2);
    const y0 = BUS + (upper ? -3 : 3), edge = upper ? y + MH : y, d = dir ? `M${CORE + dir * 28} ${y0}H${n1(mx)}V${edge}` : `M${CORE} ${BUS + (upper ? -25 : 25)}V${edge}`, t0 = i * 2;
    wires += `<path d="${d}" fill="none" stroke="${tone}" stroke-opacity=".42" stroke-width="2"/>`;
    feeds += a.pulse(d, { loop: L, from: t0 + 0.05, to: t0 + 0.7, tone, r: 4 });
    const label = (fill) => a.t(name, mx, y + MH - 13, 18, { font: "b", fill, anchor: "middle", track: 1.2 });
    const shell = (op, sw, fill, f = 1) => `<rect x="${x}" y="${y}" width="${MW}" height="${MH}" rx="8" fill="${fill}" fill-opacity="${f}" stroke="${tone}" stroke-opacity="${op}" stroke-width="${sw}"/>`;
    const lamp = (on) => `<rect x="${n1(mx - 15)}" y="${edge - 4}" width="30" height="8" rx="2.5" fill="${on ? tone : "#14303C"}" stroke="${tone}" stroke-opacity=".8" stroke-width="1.4"/>`;
    modules += shell(0.4, 1.6, "#080D15") + `<g transform="translate(${n1(x + (MW - 161 * FIT) / 2)} ${y + 6})scale(${FIT})">${readouts[name](a, 0, 0)}</g>` + lamp(false) + label(C.soft)
      + a.during(shell(1, 2.6, tone, 0.1) + lamp(true) + label("#FFFFFF"), { loop: L, from: t0 + 0.65, to: Math.min(L, t0 + 2.65) });
  });
  const core = `<circle cx="${CORE}" cy="${BUS}" r="92" fill="url(#aura)"/><circle class="wave" cx="${CORE}" cy="${BUS}" r="16" fill="none" stroke="${C.cyan}" stroke-width="1.6"/><circle cx="${CORE}" cy="${BUS}" r="28" fill="${C.void}" stroke="${C.cyan}" stroke-width="2.4"/><circle class="spin" cx="${CORE}" cy="${BUS}" r="21.5" fill="none" stroke="${C.cyan}" stroke-width="2.8" stroke-dasharray="28 17"/><circle class="spin back" cx="${CORE}" cy="${BUS}" r="15.5" fill="none" stroke="${C.ice}" stroke-opacity=".6" stroke-width="1.6" stroke-dasharray="3.4 6.4"/><circle class="beat" cx="${CORE}" cy="${BUS}" r="8.5" fill="url(#hot)"/>${a.t("MODEL", CORE + 40, BUS + 21, 14, { font: "b", fill: C.ice, track: 1 })}`;

  // The loop everything runs on, along the bottom.
  const steps = ["BUILD", "INSTRUMENT", "EVALUATE", "IMPROVE"], ry = H - 44;
  let sx = 224, loop = `<rect x="1" y="${ry}" width="${W - 2}" height="43" fill="${C.void}" fill-opacity=".72"/><path d="M1 ${ry}H${W - 1}" stroke="${C.cyan}" stroke-opacity=".22"/>${a.t("SYSTEMS IN MOTION", 28, ry + 28, 15, { font: "b", fill: C.cyan, track: 1 })}`;
  const room = (W - 28 - sx - steps.reduce((s, w) => s + width(w, 15.5, "b", 1), 0)) / 3;
  steps.forEach((s, i) => { const w = width(s, 15.5, "b", 1); loop += a.t(s, sx, ry + 28, 15.5, { font: "b", fill: C.soft, track: 1 }) + a.during(a.t(s, sx, ry + 28, 15.5, { font: "b", fill: "#FFFFFF", track: 1 }) + `<path d="M${n1(sx)} ${ry + 37}h${n1(w)}" stroke="${C.cyan}" stroke-width="2.4"/>`, { loop: 8, from: i * 2, to: i * 2 + 2 }); if (i < 3) { const d = `M${n1(sx + w + 12)} ${ry + 22}h${n1(room - 24)}`; loop += `<path d="${d}" stroke="${C.cyan}" stroke-opacity=".45" stroke-width="2" stroke-dasharray="2 6"/>` + a.pulse(d, { loop: 8, from: i * 2 + 1.4, to: i * 2 + 2, r: 3 }); } sx += w + room; });

  const badge = "4× HACKATHONS", bw = width(badge, 15.5, "b", 1), bx = n1(W - 82 - bw);
  const pill = `<rect x="${bx}" y="10" width="${n1(bw + 54)}" height="29" rx="14.5" fill="${GOLD}" fill-opacity=".12" stroke="${GOLD}" stroke-width="1.6"/><rect class="glint" x="${bx}" y="10" width="${n1(bw + 54)}" height="29" rx="14.5" fill="none" stroke="#FFE6B0" stroke-width="1.6"/>${trophy(n1(W - 61 - bw), 24.5, GOLD)}${a.t(badge, W - 42, 30, 15.5, { font: "b", fill: "#FFDC9A", anchor: "end", track: 1 })}`;
  return a.render(`${frame(a, { left: "AI SYSTEMS BUILDER", glow: "50% 68%" })}${pill}
${title}
${wires}${feeds}${modules}
${core}
${loop}`);
}
