// The four applied systems.
import { C, W, box, cross, frame, heading, hex, lit, n1, rail, sheet, strip, tick, width, wire } from "./kit.mjs";

const H = 420;

export function mnemos() {
  const L = 12, a = sheet(H, "MNEMOS: self-editing bi-temporal memory", "Four operations run in turn: add, update, delete, no-op. Two timelines show when a fact was observed and when it was true. Old versions close but are never erased.", 7.2);
  const x0 = 484, x1 = 846, at = (s) => x0 + (s / L) * (x1 - x0), ops = ["ADD", "UPDATE", "DELETE", "NOOP"];
  const chips = ops.map((o, i) => { const x = 372 + i * 122; return box(x, 66, 114, 38, { op: 0.4 }) + a.t(o, x + 57, 91, 16, { font: "b", fill: C.soft, anchor: "middle" }) + a.during(`<rect x="${x}" y="66" width="114" height="38" rx="7" fill="${C.cyan}"/>` + a.t(o, x + 57, 91, 16, { font: "b", fill: C.void, anchor: "middle" }), { loop: L, from: i * 3, to: i * 3 + 3 }); }).join("");
  a.css += `.cover{animation:cover ${L}s linear infinite}@keyframes cover{from{transform:translateX(0)}to{transform:translateX(${x1 - x0}px)}}`;
  a.defs += `<clipPath id="lanes"><rect x="${x0 - 12}" y="120" width="398" height="142"/></clipPath>`;
  const bar = (s, e, y, tone, label, op = 1) => `<rect x="${n1(at(s) + 2)}" y="${y}" width="${n1(at(e) - at(s) - 4)}" height="30" rx="6" fill="${tone}" fill-opacity="${0.2 * op}" stroke="${tone}" stroke-opacity="${op}" stroke-width="2"/>` + a.t(label, at(s) + 14, y + 20.5, 15.5, { font: "b", fill: tone });
  const dot = (s, label) => `<rect x="${n1(at(s) + 9)}" y="144" width="${n1(width(label, 15) + 10)}" height="16" fill="${C.void}"/><circle cx="${n1(at(s))}" cy="152" r="7" fill="${C.void}" stroke="${C.cyan}" stroke-width="2.6"/><circle cx="${n1(at(s))}" cy="152" r="2.6" fill="${C.ice}"/>` + a.t(label, at(s) + 14, 157, 15, { fill: C.soft });
  return a.render(`${frame(a, { left: "SYSTEM // 03", meta: "MIT LICENSE", right: "BETA // RESEARCH", glow: "72% 45%" })}
${heading(a, "MNEMOS", ["Self-editing", "bi-temporal memory."], { size: 46, y: 108, body: ["Revises memory while preserving", "when knowledge was observed and", "when it was valid."] })}
${chips}${a.t("OBSERVED", 372, 157, 15.5, { font: "b", fill: C.cyan })}${a.t("VALID", 372, 220, 15.5, { font: "b", fill: C.cyan })}
${box(x0 - 14, 118, 402, 146, { op: 0.35 })}<g clip-path="url(#lanes)"><path d="M${x0} 152H${x1}" stroke="${C.line}" stroke-width="2"/>${dot(0.1, "write")}${dot(3, "revise")}${dot(6, "retire")}${dot(9, "recall")}
${bar(0, 3, 200, C.violet, "fact v1")}${bar(3, 6, 200, C.cyan, "fact v2")}<path d="M${n1(at(6))} 192v46" stroke="${C.red}" stroke-width="2.6"/>${a.t("closed, kept", at(6) + 12, 220.5, 15.5, { fill: C.soft })}
<g class="cover"><rect x="${x0 - 1}" y="118" width="${x1 - x0 + 20}" height="146" fill="${C.void}" fill-opacity=".86"/><path d="M${x0} 124V258" stroke="${C.ice}" stroke-width="2.4"/><circle cx="${x0}" cy="124" r="4.5" fill="#fff"/></g></g>
${strip(a, 300, [["6-SIGNAL RETRIEVAL", "token-aware packing"], ["KNOWLEDGE GRAPH", "temporal links"], ["FSRS", "spaced repetition"], ["SLEEP CONSOLIDATION", "and decay"]], { loop: 8 })}
${rail(a, ["Python", "MCP", "FastAPI", "Neo4j", "FAISS", "RAGAS"])}`);
}

export function cortexos() {
  const L = 12, a = sheet(H, "CortexOS: evidence-backed company research", "Sources feed research agents. Each claim passes a deterministic Rust check. Exact, normalized and fuzzy matches are kept. A claim with no source is dropped.", 9);
  const gx = 588, gy = 178, rows = [["EXACT", C.green], ["NORMALIZED", C.green], ["NO SOURCE", C.red], ["FUZZY", C.green]];
  a.css += `.rot{animation:rot 6s linear infinite;transform-box:fill-box;transform-origin:center}@keyframes rot{to{transform:rotate(360deg)}}`;
  const docs = [96, 158, 220].map((y) => `<path d="M376 ${y}h28l10 10v30h-38z" fill="${C.void}" stroke="${C.cyan}" stroke-opacity=".7" stroke-width="2" stroke-linejoin="round"/><path d="M383 ${y + 17}h22M383 ${y + 25}h22M383 ${y + 33}h14" stroke="${C.soft}" stroke-width="2.2"/>`).join("");
  const inn = [116, 178, 240].map((y) => `M414 ${y}C440 ${y} 436 ${gy} 456 ${gy}`), link = `M516 ${gy}H${gx - 48}`;
  let out = "", run = "";
  rows.forEach(([label, tone], i) => {
    const y = 74 + i * 54, from = 0.4 + i * 2.9, path = `M${gx + 48} ${gy}C668 ${gy} 664 ${y + 20} 690 ${y + 20}`;
    out += wire(path, C.cyan, 0.25) + box(690, y, 166, 40, { op: 0.35 }) + a.t(label, 706, y + 26, 16, { font: "b", fill: C.dim });
    run += a.pulse(inn[i % 3], { loop: L, from, to: from + 0.7 }) + a.pulse(link, { loop: L, from: from + 0.8, to: from + 1.2 }) + a.pulse(path, { loop: L, from: from + 1.6, to: from + 2.2, tone })
      + a.during(`<path d="${hex(gx, gy, 48)}" fill="${tone}" fill-opacity=".18" stroke="${tone}" stroke-width="3.2"/>`, { loop: L, from: from + 1.2, to: from + 2 })
      + a.during(lit(690, y, 166, 40, tone) + a.t(label, 706, y + 26, 16, { font: "b", fill: tone }) + (tone === C.red ? cross(836, y + 20, tone, 6) : tick(828, y + 20, tone, 0.9)), { loop: L, from: from + 2.2, to: 11.9 });
  });
  return a.render(`${frame(a, { left: "SYSTEM // 04", meta: "LOCAL APPLICATION · APACHE-2.0", right: "DETERMINISTIC VERIFY", glow: "72% 45%" })}
${heading(a, "CORTEXOS", ["Evidence-backed", "company research."], { size: 46, y: 108, body: ["Multi-agent research with", "deterministic verification", "against source evidence."] })}
${docs}${inn.map((d) => wire(d)).join("")}${wire(link)}
${box(456, gy - 26, 60, 52, { op: 0.7 })}<g fill="${C.cyan}"><circle cx="474" cy="${gy - 6}" r="5"/><circle cx="498" cy="${gy - 6}" r="5"/><circle cx="486" cy="${gy + 11}" r="5"/></g><path d="M474 ${gy - 6}H498L486 ${gy + 11}Z" fill="none" stroke="${C.cyan}" stroke-width="2"/>${a.t("agents", 486, gy + 48, 15, { fill: C.soft, anchor: "middle" })}
<path d="${hex(gx, gy, 48)}" fill="${C.void}" stroke="${C.cyan}" stroke-width="2.4"/><circle class="rot" cx="${gx}" cy="${gy}" r="36" fill="none" stroke="${C.ice}" stroke-opacity=".6" stroke-width="2.2" stroke-dasharray="50 176"/>${a.t("RUST", gx, gy - 1, 15.5, { font: "b", anchor: "middle" })}${a.t("CHECK", gx, gy + 17, 15.5, { font: "b", anchor: "middle" })}
${out}${run}
${strip(a, 306, [["MULTI-AGENT", "research workflow"], ["TAURI + REACT", "local app"], ["SQLITE", "local state"], ["RUST + TOKIO", "verify core"]], { loop: 8 })}
${rail(a, ["Tauri", "React", "TypeScript", "Rust", "Tokio", "SQLite"])}`);
}

export function heyclara() {
  const L = 10, a = sheet(H, "HeyClara: always-on personal agent", "A clock triggers a job, the agent works in a saved workspace with tools, then delivers to Telegram, Slack, voice and SMS. What it learned goes back into memory.", 5.6);
  const cy = 166, chan = ["TELEGRAM", "SLACK", "VOICE", "SMS"];
  a.css += `.hh{transform-box:view-box;transform-origin:412px ${cy}px;animation:hh ${L}s linear infinite}.hm{transform-box:view-box;transform-origin:412px ${cy}px;animation:hh 2.5s linear infinite}@keyframes hh{to{transform:rotate(360deg)}}`;
  const back = `M646 ${cy + 40}C646 270 512 270 512 ${cy + 34}`;
  let ticks = ""; for (let i = 0; i < 12; i += 1) ticks += `<path d="M412 ${cy - 32}v6" stroke="${C.cyan}" stroke-opacity=".7" stroke-width="2" transform="rotate(${i * 30} 412 ${cy})"/>`;
  const outs = chan.map((c, i) => { const y = 72 + i * 52, d = `M686 ${cy}C712 ${cy} 706 ${y + 19} 730 ${y + 19}`; return wire(d, C.cyan, 0.28) + box(730, y, 126, 38, { op: 0.4 }) + a.t(c, 793, y + 25, 16, { font: "b", fill: C.dim, anchor: "middle" }) + a.pulse(d, { loop: L, from: 4 + i * 0.5, to: 4.7 + i * 0.5 }) + a.during(lit(730, y, 126, 38, C.cyan) + a.t(c, 793, y + 25, 16, { font: "b", anchor: "middle" }), { loop: L, from: 4.7 + i * 0.5, to: 8.4 }); }).join("");
  return a.render(`${frame(a, { left: "SYSTEM // 05", meta: "PUBLIC PACKAGE · v0.4.4 · MIT", right: "ALWAYS ON", glow: "70% 45%" })}
${heading(a, "HEYCLARA", ["Always-on", "personal agent."], { size: 46, y: 108, body: ["Scheduled work, persistent", "context, memory consolidation,", "and channel delivery."] })}
<circle cx="412" cy="${cy}" r="38" fill="${C.void}" stroke="${C.cyan}" stroke-width="2.4"/>${ticks}<path class="hh" d="M412 ${cy}V${cy - 16}" stroke="${C.ink}" stroke-width="3.6" stroke-linecap="round"/><path class="hm" d="M412 ${cy}V${cy - 25}" stroke="${C.cyan}" stroke-width="2.6" stroke-linecap="round"/><circle cx="412" cy="${cy}" r="3.6" fill="#fff"/>
${wire(`M450 ${cy}H480`)}${box(480, cy - 34, 66, 68, { op: 0.7 })}<path d="M495 ${cy - 12}h14l5 6h17v22h-36z" fill="none" stroke="${C.cyan}" stroke-width="2.4" stroke-linejoin="round"/>
${wire(`M546 ${cy}H606`)}<path d="${hex(646, cy, 40)}" fill="${C.void}" stroke="${C.cyan}" stroke-width="2.4"/>${a.t("AGENT", 646, cy + 5.5, 15.5, { font: "b", anchor: "middle" })}
${a.t("schedule", 412, cy - 54, 15, { fill: C.soft, anchor: "middle" })}${a.t("workspace", 513, cy - 54, 15, { fill: C.soft, anchor: "middle" })}${a.t("mcp tools", 646, cy - 54, 15, { fill: C.soft, anchor: "middle" })}
<path d="${back}" fill="none" stroke="${C.violet}" stroke-opacity=".6" stroke-width="2" stroke-dasharray="5 7"/>${a.t("memory", 579, 280, 15, { fill: C.violet, anchor: "middle" })}
${a.pulse(`M450 ${cy}H480`, { loop: L, from: 0.8, to: 1.2 })}${a.during(lit(480, cy - 34, 66, 68, C.cyan), { loop: L, from: 1.2, to: 2.4 })}${a.pulse(`M546 ${cy}H606`, { loop: L, from: 2.2, to: 2.8 })}
${a.during(`<path d="${hex(646, cy, 40)}" fill="${C.cyan}" fill-opacity=".2" stroke="${C.cyan}" stroke-width="3.4"/>`, { loop: L, from: 2.8, to: 6.4 })}${outs}${a.pulse(back, { loop: L, from: 6.6, to: 8.2, tone: C.violet })}
${strip(a, 306, [["DURABLE JOBS", "on a schedule"], ["AUDIT RECORDS", "for every run"], ["TWO-STAGE MEMORY", "consolidation"], ["FAILOVER", "to a second agent"]], { loop: 8 })}
${rail(a, ["Bun", "TypeScript", "Claude Agent SDK", "MCP", "PostgreSQL", "Zod"])}`);
}

export function vygot() {
  const L = 9, a = sheet(326, "VYGOT: adaptive learning intelligence", "A loop between a learner, an adaptation step and the next lesson. A private team project with a public launch upcoming.", 2.7);
  const y = 170, xs = [432, 616, 800], back = `M800 ${y + 44}C800 296 432 296 432 ${y + 44}`;
  const node = (x, label, r, note) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.void}" stroke="${C.violet}" stroke-width="2.4"/>` + a.t(label, x, y - 74, 16, { font: "b", fill: C.soft, anchor: "middle" }) + a.t(note, x, y - 55, 14, { fill: C.dim, anchor: "middle" });
  a.css += `.or{transform-box:fill-box;transform-origin:center;animation:or 7s linear infinite}@keyframes or{to{transform:rotate(360deg)}}`;
  const on = (x, from, to) => a.during(`<circle cx="${x}" cy="${y}" r="43" fill="${C.violet}" fill-opacity=".22" stroke="${C.violet}" stroke-width="3.4"/>`, { loop: L, from, to });
  return a.render(`${frame(a, { left: "SYSTEM // 06", meta: "LAUNCH UPCOMING", right: "PRIVATE TEAM PROJECT", tone: C.violet, glow: "70% 50%" })}
${heading(a, "VYGOT", ["Adaptive learning", "intelligence."], { size: 46, y: 108, tone: C.violet, body: ["Personalizes instructional", "strategy around how an", "individual learner learns."] })}
${wire(`M476 ${y}H572M660 ${y}H756`, C.violet, 0.5)}<path d="${back}" fill="none" stroke="${C.violet}" stroke-opacity=".5" stroke-width="2" stroke-dasharray="5 7"/>
${node(xs[0], "LEARNER", 43, "signals")}${node(xs[1], "ADAPTATION", 43, "loop")}${node(xs[2], "NEXT STEP", 43, "instruction")}
<circle cx="432" cy="${y - 9}" r="9" fill="none" stroke="${C.ink}" stroke-width="2.6"/><path d="M415 ${y + 20}c2-14 32-14 34 0" fill="none" stroke="${C.ink}" stroke-width="2.6" stroke-linecap="round"/>
<circle class="or" cx="616" cy="${y}" r="26" fill="none" stroke="${C.ink}" stroke-width="2.6" stroke-dasharray="34 20"/><circle cx="616" cy="${y}" r="7" fill="${C.violet}"/>
<path d="M784 ${y + 14}V${y + 2}h12V${y - 8}h12V${y - 18}h8" fill="none" stroke="${C.ink}" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>
${a.t("Product details remain private before launch.", 28, 300, 14, { fill: C.dim })}
${on(432, 0, 1.6)}${a.pulse(`M476 ${y}H572`, { loop: L, from: 1.4, to: 2.4, tone: C.violet })}${on(616, 2.4, 4.4)}${a.pulse(`M660 ${y}H756`, { loop: L, from: 4.2, to: 5.2, tone: C.violet })}${on(800, 5.2, 7)}${a.pulse(back, { loop: L, from: 6.8, to: 8.8, tone: C.violet })}`);
}
