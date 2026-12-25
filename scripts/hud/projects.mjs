// One card per project. Every diagram runs the thing it describes.
import { C, W, box, cross, frame, heading, hex, lit, n1, rail, sheet, strip, tick, wire } from "./kit.mjs";

const stages = (a, y, names, loop, times, tone) => {
  const w = 198, gap = 12;
  return names.map((name, i) => {
    const x = 28 + i * (w + gap);
    return box(x, y, w, 40, { tone, op: 0.35 }) + a.t(name, x + w / 2, y + 26, 16, { font: "b", fill: C.soft, anchor: "middle", track: 0.6 })
      + times[i].map(([from, to, hot = tone]) => a.during(`<rect x="${x}" y="${y}" width="${w}" height="40" rx="7" fill="${hot}"/>` + a.t(name, x + w / 2, y + 26, 16, { font: "b", fill: C.void, anchor: "middle", track: 0.6 }), { loop, from, to })).join("")
      + (i ? wire(`M${x - gap} ${y + 20}h${gap}`, tone, 0.6) : "");
  }).join("");
};

export function atlas() {
  const H = 474, L = 12, a = sheet(H, "ATLAS: parallel agents, one verified result", "Two agent branches merge at a checking gate. The first pair conflicts because one renamed userId while the other still reads it, and is blocked. The second pair agrees and lands.", 2.9);
  const sh = (cmd, code, tone) => a.t(code, 46, 341, 15, { font: "b", fill: tone });
  const gx = 654, gy = 196, A = `M556 122C600 122 596 ${gy} ${gx - 56} ${gy}`, B = `M556 270C600 270 596 ${gy} ${gx - 56} ${gy}`;
  a.css += `.r1{animation:turn 5s linear infinite;transform-box:fill-box;transform-origin:center}.r2{animation:turn 8s linear infinite reverse;transform-box:fill-box;transform-origin:center}@keyframes turn{to{transform:rotate(360deg)}}`;
  const agent = (y, name, bad, good) => box(376, y, 180, 76, { op: 0.55 }) + a.t(name, 392, y + 29, 17, { font: "b", fill: C.cyan })
    + a.during(a.t(bad, 392, y + 56, 15, { fill: C.ink }), { loop: L, from: 0, to: 6, rest: 1 }) + a.during(a.t(good, 392, y + 56, 15, { fill: C.ink }), { loop: L, from: 6, to: 12 });
  const out = (y, label, tone) => box(738, y, 118, 60, { tone, op: 0.4 }) + a.t(label, 797, y + 36, 16.5, { font: "b", fill: C.dim, anchor: "middle" });
  const hot = (y, label, tone) => lit(738, y, 118, 60, tone) + a.t(label, 797, y + 36, 16.5, { font: "b", fill: tone, anchor: "middle" });
  return a.render(`${frame(a, { left: "FLAGSHIP // 01", meta: "LOCAL-FIRST · APACHE-2.0", right: "PUBLIC BETA", glow: "74% 40%" })}
${heading(a, "ATLAS", ["Parallel agents.", "One verified result."], { size: 54, y: 114, body: ["Two branches can pass alone,", "merge cleanly, and still", "break together. ATLAS", "checks them combined."] })}
${wire(A)}${wire(B)}${wire(`M${gx + 56} ${gy}C716 ${gy} 706 134 738 134`, C.red, 0.4)}${wire(`M${gx + 56} ${gy}C716 ${gy} 706 260 738 260`, C.green, 0.4)}
${agent(84, "agent/a", "userId→subjectId", "adds subjectId")}${agent(232, "agent/b", "reads userId", "reads userId")}
<path d="${hex(gx, gy, 56)}" fill="${C.void}" stroke="${C.cyan}" stroke-width="2.4"/>
<circle class="r1" cx="${gx}" cy="${gy}" r="43" fill="none" stroke="${C.cyan}" stroke-opacity=".75" stroke-width="2.5" stroke-dasharray="60 210"/><circle class="r2" cx="${gx}" cy="${gy}" r="36" fill="none" stroke="${C.ice}" stroke-opacity=".5" stroke-width="2" stroke-dasharray="30 83"/>
${a.t("CHECK", gx, gy + 5.5, 15.5, { font: "b", anchor: "middle", track: 0.5 })}
${out(104, "BLOCKED", C.red)}${out(230, "LANDED", C.green)}
${a.pulse(A, { loop: L, from: 0.6, to: 2.2 })}${a.pulse(B, { loop: L, from: 0.6, to: 2.2 })}
${a.during(`<path d="${hex(gx, gy, 56)}" fill="${C.red}" fill-opacity=".2" stroke="${C.red}" stroke-width="3.5"/>${cross(gx, gy + 24, C.red, 7)}`, { loop: L, from: 2.3, to: 5.8 })}
${a.during(hot(104, "BLOCKED", C.red) + a.t("CONTRACT_BREAK", 856, 92, 15.5, { font: "b", fill: C.red, anchor: "end" }), { loop: L, from: 2.6, to: 5.8 })}
${a.pulse(A, { loop: L, from: 6.6, to: 8.2 })}${a.pulse(B, { loop: L, from: 6.6, to: 8.2 })}
${a.during(`<path d="${hex(gx, gy, 56)}" fill="${C.green}" fill-opacity=".16" stroke="${C.green}" stroke-width="3.5"/>${tick(gx - 8, gy + 24)}`, { loop: L, from: 8.3, to: 11.8 })}
${a.pulse(`M${gx + 56} ${gy}C716 ${gy} 706 260 738 260`, { loop: L, from: 8.6, to: 9.4, tone: C.green })}
${a.during(hot(230, "LANDED", C.green) + a.t("RECEIPT MATCHED", 856, 312, 15.5, { font: "b", fill: C.green, anchor: "end" }), { loop: L, from: 9.4, to: 11.8 })}
${box(28, 294, 328, 60, { op: 0.35 })}${a.t("$", 46, 318, 15, { font: "b", fill: C.green })}${a.t("atlas preflight A B", 64, 318, 15, { font: "b" })}${a.during(sh("", "exit 1  CONTRACT_BREAK", C.red), { loop: L, from: 2.6, to: 6 })}${a.during(sh("", "exit 0  NO_DETECTED_CONFLICT", C.green), { loop: L, from: 8.4, to: 11.9 })}
${stages(a, 368, ["DETECT", "COORDINATE", "VERIFY", "LAND"], 12, [[[0.3, 2.3], [2.3, 5.8, C.red], [6.2, 7.4]], [[7.4, 8.4]], [[8.4, 9.6]], [[9.6, 11.8, C.green]]], C.cyan)}
${rail(a, ["Go", "TypeScript", "SQLite", "Docker", "MCP"])}`);
}

export function controlSurface() {
  const H = 510, L = 14, a = sheet(H, "ControlSurface: production engineering for AI agents", "A live trace of agent runs with the same red failure repeating. The failures are grouped, reviewed into a regression case, and the release gate moves from block to pass.", 3.8);
  // A scrolling scope: the signal repeats every 484 units, so it never jumps.
  const S = 484, x0 = 372, y0 = 150, wave = (x) => 7 * Math.sin((x / S) * Math.PI * 14) + 4 * Math.sin((x / S) * Math.PI * 30 + 1) + 3 * Math.sin((x / S) * Math.PI * 54);
  const hits = [96, 236, 398], line = []; const reds = [];
  for (let x = 0; x <= S * 2; x += 4) { const u = x % S, h = hits.find((v) => Math.abs(u - v) < 14); line.push(`${x} ${n1(y0 + wave(u) - (h === undefined ? 0 : 46 * Math.exp(-(((u - h) / 5) ** 2)) - 18 * Math.exp(-(((u - h - 8) / 4) ** 2))))}`); }
  for (const base of [0, S]) for (const h of hits) reds.push(`<circle cx="${base + h}" cy="${y0 - 47}" r="11" fill="${C.red}" fill-opacity=".22"/><circle cx="${base + h}" cy="${y0 - 47}" r="5" fill="${C.red}"/><path d="M${base + h - 14} ${y0 - 66}h28v88h-28z" fill="${C.red}" fill-opacity=".09" stroke="${C.red}" stroke-opacity=".5"/>`);
  a.defs += `<clipPath id="scope"><rect x="${x0}" y="70" width="${S}" height="124" rx="7"/></clipPath>`;
  a.css += `.roll{animation:roll 9s linear infinite}@keyframes roll{from{transform:translateX(${x0 - S}px)}to{transform:translateX(${x0}px)}}`;
  const verbs = ["STRUCTURE", "DIAGNOSE", "REVIEW", "SHIP"], bx = [372, 497, 622, 747], bw = 109, by = 226, bh = 108, seq = [[0.4, 3.2], [3.2, 6], [6, 8.8], [8.8, 13.6]];
  const icon = [
    (x, t) => `<g fill="none" stroke="${t}" stroke-width="2.4"><path d="M${x - 22} 262L${x} 250L${x + 22} 262M${x} 250V274"/></g>${[[-22, 262], [0, 250], [22, 262], [0, 274]].map(([p, q]) => `<circle cx="${x + p}" cy="${q}" r="5" fill="${t}"/>`).join("")}`,
    (x, t) => [[-9, 256], [6, 252], [12, 266], [-3, 270], [-15, 269], [0, 261]].map(([p, q]) => `<circle cx="${x + p}" cy="${q}" r="5" fill="${t}"/>`).join("") + `<circle cx="${x - 1}" cy="262" r="23" fill="none" stroke="${t}" stroke-width="2" stroke-dasharray="4 4"/>`,
    (x, t) => `<path d="M${x - 15} 246h22l8 8v24h-30z" fill="none" stroke="${t}" stroke-width="2.4" stroke-linejoin="round"/>${tick(x - 8, 264, t)}`,
    (x, t) => `<path d="M${x - 18} 278V252a18 12 0 0 1 36 0V278M${x} 243V278" fill="none" stroke="${t}" stroke-width="2.4"/>`,
  ];
  const names = [["AgentRun", "Graph"], ["Failure", "intelligence"], ["Regression", "cases"], ["Release", "gates"]];
  const stage = names.map((n, i) => {
    const x = bx[i], m = x + bw / 2, words = (f) => n.map((s, k) => a.t(s, m, 302 + k * 19, s.length > 11 ? 14 : 15.5, { font: "b", fill: f, anchor: "middle" })).join("");
    const verb = (f) => a.t(verbs[i], m, 215, 14, { font: "b", fill: f, anchor: "middle", track: 0.6 });
    const base = verb(C.dim) + box(x, by, bw, bh, { op: 0.45 }) + icon[i](m, C.soft) + words(C.soft) + (i ? wire(`M${x - 16} ${by + 54}h16`, C.cyan, 0.7) : "");
    const tone = i === 1 ? C.red : i === 2 ? C.amber : C.cyan;
    return base + a.during(verb(tone) + lit(x, by, bw, bh, tone) + icon[i](m, tone) + words(C.ink), { loop: L, from: seq[i][0], to: seq[i][1] });
  }).join("");
  const gate = (label, tone) => `<rect x="622" y="346" width="234" height="38" rx="7" fill="${tone}"/>` + a.t(label, 739, 371, 17, { font: "x", fill: C.void, anchor: "middle", track: 1 });
  return a.render(`${frame(a, { left: "FLAGSHIP // 02", meta: "v0.1.0-rc.1 · SELF-HOSTED · APACHE-2.0", right: "RELEASE CANDIDATE", glow: "74% 35%" })}
${a.t("CONTROL", 28, 112, 50, { font: "x", track: 1 })}${heading(a, "SURFACE", ["Production engineering", "for AI agents."], { size: 50, y: 164, body: ["Failures become evidence and", "reviewed regressions support", "repeatable releases."] })}
${box(x0, 70, S, 124, { op: 0.45 })}<g clip-path="url(#scope)"><path d="M${x0} ${y0}h${S}" stroke="${C.line}"/><g class="roll">${reds.join("")}<path d="M${line.join("L")}" fill="none" stroke="${C.cyan}" stroke-width="2.4" stroke-linejoin="round"/></g></g>
${stage}
${box(372, 346, 238, 38, { op: 0.45 })}${a.t("SAME FAILURE ×3", 491, 371, 15.5, { font: "b", fill: C.red, anchor: "middle", track: 0.5 })}
${a.during(gate("BLOCK", C.red), { loop: L, from: 0, to: 9, rest: 1 })}${a.during(gate("PASS", C.green), { loop: L, from: 9, to: 14 })}
${strip(a, 402, [["TRACE", "captured"], ["FAILURE", "grouped"], ["CASE", "reviewed"], ["DECISION", "recorded"]], { loop: L, mark: true })}
${rail(a, ["Python", "OpenTelemetry", "PostgreSQL", "ClickHouse", "Next.js", "Docker Compose"])}`);
}
