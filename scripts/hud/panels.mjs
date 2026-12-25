// Portfolio map, stack, principles, live telemetry and the closing panel.
import { C, W, box, frame, lit, n1, sheet, strip, tick, width, wire } from "./kit.mjs";

export function portfolio() {
  const rows = [
    ["INTEGRATE", "PARALLEL AGENTS", "ATLAS", ["Contract checks, isolated verification, and landing", "with a matching receipt."], "DETECT → COORDINATE → VERIFY → LAND", "PUBLIC", C.cyan],
    ["OPERATE", "PRODUCTION AI", "ControlSurface", ["Agent observability, failure intelligence, regression", "evidence, and release gates."], "TRACE → DIAGNOSE → EVALUATE → RELEASE", "PUBLIC", C.cyan],
    ["REMEMBER", "TEMPORAL STATE", "MNEMOS", ["Bi-temporal memory, hybrid retrieval, graph provenance,", "and consolidation."], "INGEST → RESOLVE → RETRIEVE → CONSOLIDATE", "PUBLIC", C.cyan],
    ["VERIFY", "SOURCE EVIDENCE", "CortexOS", ["Multi-agent company research with deterministic,", "source-backed verification."], "RESEARCH → EXTRACT → VERIFY → REPORT", "PUBLIC", C.cyan],
    ["ACT", "AUTOMATION", "HeyClara", ["Persistent personal automation across scheduled", "workflows."], "ALWAYS-ON AGENT DAEMON", "PUBLIC", C.cyan],
    ["TEACH", "LEARNING", "VYGOT", ["Adaptive learning intelligence for personalized", "instruction."], "PUBLIC LAUNCH UPCOMING", "PRIVATE", C.violet],
  ];
  const h = 98, gap = 10, H = 66 + rows.length * (h + gap) + 14, L = 12, a = sheet(H, "System portfolio", rows.map((r) => `${r[2]}: ${r[3].join(" ")}`).join(" "));
  const body = rows.map(([verb, area, name, lines, flow, open, tone], i) => {
    const y = 66 + i * (h + gap), m = y + h / 2, on = { loop: L, from: i * 2, to: i * 2 + 2 };
    const label = (f, g) => a.t(verb, 112, m - 1, 17, { font: "b", fill: f, anchor: "middle", track: 1 }) + a.t(area, 112, m + 21, 14, { font: "b", fill: g, anchor: "middle" });
    return box(28, y, 168, h, { tone, op: 0.5 }) + label(tone, C.dim) + wire(`M196 ${m}H222`, tone, 0.6) + box(222, y, 634, h, { tone, op: 0.3 })
      + a.during(`<rect x="28" y="${y}" width="168" height="${h}" rx="7" fill="${tone}"/>` + label(C.void, C.void) + lit(222, y, 634, h, tone) + `<path d="M196 ${m}h26" stroke="${tone}" stroke-width="3"/>`, on)
      + a.t(name, 242, y + 31, 20, { font: "x" }) + a.t(flow, 838, y + 30, 14, { font: "b", fill: tone, anchor: "end" }) + lines.map((l, k) => a.t(l, 242, y + 58 + k * 22, 15.5, { fill: C.soft })).join("") + a.t(open, 838, y + 80, 14, { font: "b", fill: C.dim, anchor: "end" });
  }).join("");
  return a.render(`${frame(a, { left: "PORTFOLIO // SYSTEM MAP", right: "6 SYSTEMS", glow: "60% 50%" })}${body}`);
}

const wrap = (words, max, join = ", ") => words.reduce((lines, w) => { const last = lines.at(-1); if (last && (last + join + w).length <= max) lines[lines.length - 1] = last + join + w; else lines.push(w); return lines; }, []);

export const stackGroups = [
  ["LANGUAGES & CORE", ["Python", "Rust", "C++", "TypeScript", "Go", "Lua", "SQL"], "SYSTEMS · SERVICES · PRODUCT"],
  ["MODELS & AI", ["PyTorch", "TensorFlow", "CUDA", "JAX", "Triton", "ONNX", "Hugging Face", "OpenAI", "Anthropic", "Gemini"], "TRAIN · INFER · EVALUATE"],
  ["AGENTS & CONTEXT", ["Claude Agent SDK", "MCP", "RAG", "tool calling", "hybrid retrieval", "BM25", "knowledge graphs", "model evaluation", "evidence-backed routing"], "TOOLS · ROUTING · EVIDENCE · GUARDRAILS"],
  ["RUNTIME & PRODUCT", ["Ray", "FastAPI", "vLLM", "SGLang", "Docker", "Kubernetes", "MLflow", "Jupyter", "React", "Next.js", "Tauri"], "SERVICE · WEB · DESKTOP SYSTEMS"],
  ["DATA & MEMORY", ["PostgreSQL", "ClickHouse", "Neo4j", "SQLite", "Redis", "temporal state", "bounded context"], "TRACEABLE CONTEXT · DURABLE STATE"],
  ["INFRA & RELIABILITY", ["Terraform", "GCP", "AWS", "Linux", "Git", "GitHub Actions", "Docker Compose", "Playwright", "OpenTelemetry", "regression tests", "release gates", "observability", "incident intelligence"], "MEASURED · REVIEWABLE · DEPLOYABLE"],
];

export function stack() {
  const w = 406, rowsOf = stackGroups.map(([, items]) => wrap(items, 39)), hs = [0, 2, 4].map((i) => 88 + 24 * Math.max(rowsOf[i].length, rowsOf[i + 1].length)), H = 66 + hs.reduce((s, h) => s + h + 12, 0) + 10, L = 12;
  const a = sheet(H, "AI systems stack", stackGroups.map(([n, t]) => `${n}: ${t.join(", ")}`).join(". "));
  const body = stackGroups.map(([name, items, tag], i) => {
    const r = Math.floor(i / 2), h = hs[r], x = 28 + (i % 2) * (w + 12), y = 66 + hs.slice(0, r).reduce((s, v) => s + v + 12, 0), on = { loop: L, from: i * 2, to: i * 2 + 2 };
    return box(x, y, w, h, { op: 0.35 }) + `<rect x="${x}" y="${y + 14}" width="4" height="${h - 28}" rx="2" fill="${C.cyan}"/>` + a.during(lit(x, y, w, h, C.cyan), on)
      + a.t(name, x + 22, y + 34, 17.5, { font: "b", fill: C.cyan, track: 1 }) + a.t(String(items.length), x + w - 18, y + 34, 17.5, { font: "b", fill: C.dim, anchor: "end" })
      + rowsOf[i].map((l, k, all) => a.t(k < all.length - 1 ? `${l},` : l, x + 22, y + 64 + k * 24, 15.5, { font: "b" })).join("") + a.t(tag, x + 22, y + h - 15, 14, { fill: C.dim });
  }).join("");
  return a.render(`${frame(a, { left: "STACK // SHIPPED AI SYSTEMS", right: "6 DOMAINS", glow: "50% 50%" })}${body}`);
}

export function principles() {
  const w = 406, h = 258, H = 66 + 2 * (h + 12) + 10, L = 8, a = sheet(H, "Engineering principles", "Reduce apparent complexity. Design for evolution. Shorten the feedback loop. Turn failure into knowledge.");
  const cell = [[28, 66], [446, 66], [28, 336], [446, 336]];
  const items = [
    ["REDUCE APPARENT COMPLEXITY", ["Hide difficult decisions behind small,", "stable interfaces with clear", "responsibilities."], "A PHILOSOPHY OF SOFTWARE DESIGN", "JOHN OUSTERHOUT"],
    ["DESIGN FOR EVOLUTION", ["Choose architecture for operability,", "simplicity, and safe change as", "requirements move."], "DESIGNING DATA-INTENSIVE APPLICATIONS", "MARTIN KLEPPMANN"],
    ["SHORTEN THE FEEDBACK LOOP", ["Ship small, measurable changes and use", "delivery data to guide the next", "decision."], "ACCELERATE", "FORSGREN · HUMBLE · KIM"],
    ["TURN FAILURE INTO KNOWLEDGE", ["Observe failures, review them without", "blame, and engineer against", "recurrence."], "SITE RELIABILITY ENGINEERING", "BEYER · JONES · PETOFF · MURPHY"],
  ];
  a.css += `.tw{stroke-dasharray:5 8;animation:tw 1s linear infinite}@keyframes tw{to{stroke-dashoffset:-13}}@keyframes sp{to{transform:rotate(360deg)}}.sw{animation:sw ${L}s ease-in-out infinite}@keyframes sw{0%,30%{transform:none;opacity:1}42%,78%{transform:translateY(-34px);opacity:0}79%{transform:none;opacity:0}92%,100%{opacity:1}}.sn{animation:sn ${L}s ease-in-out infinite}@keyframes sn{0%,32%{transform:translateY(34px);opacity:0}46%,84%{transform:none;opacity:1}94%,100%{transform:none;opacity:0}}`;
  const art = [
    (x, y) => { let o = ""; for (let i = 0; i < 6; i += 1) o += `<path class="tw" d="M${x + 22} ${y + 8 + i * 9}C${x + 90} ${y + 60 - i * 13} ${x + 120} ${y - 6 + i * 14} ${x + 190} ${y + 22 + i * 3.5}" fill="none" stroke="${i % 2 ? C.cyan : C.violet}" stroke-opacity=".8" stroke-width="2"/>`; return o + `<rect x="${x + 190}" y="${y + 8}" width="46" height="46" rx="8" fill="${C.void}" stroke="${C.ice}" stroke-width="2.6"/><path d="M${x + 236} ${y + 31}H${x + 384}" stroke="${C.cyan}" stroke-width="3.4"/>` + a.pulse(`M${x + 236} ${y + 31}H${x + 384}`, { loop: 2.4, from: 0.2, to: 2.1 }); },
    (x, y) => { const b = (i, t, cls = "") => `<rect${cls ? ` class="${cls}"` : ""} x="${x + 34 + i * 92}" y="${y + 10}" width="52" height="42" rx="7" fill="${C.void}" stroke="${t}" stroke-width="2.6"/>`; return `<path class="tw" d="M${x + 14} ${y + 31}H${x + 392}" stroke="${C.cyan}" stroke-width="2.6"/>${b(0, C.cyan)}${b(1, C.cyan)}${b(3, C.cyan)}${b(2, C.violet, "sw")}${b(2, C.amber, "sn")}`; },
    (x, y) => [[66, 28, 4.2, C.violet], [168, 21, 2.6, C.cyan], [254, 15, 1.6, C.ice], [326, 10, 0.9, C.green]].map(([dx, r, s, t]) => { const c = 2 * Math.PI * r; return `<g transform="translate(${x + dx} ${y + 31})"><circle r="${r}" fill="none" stroke="${t}" stroke-opacity=".25" stroke-width="3"/><g style="animation:sp ${s}s linear infinite"><circle r="${r}" fill="none" stroke="${t}" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="${n1(c * 0.35)} ${n1(c)}"/></g></g>`; }).join("") + `<path d="M${x + 102} ${y + 31}h36M${x + 197} ${y + 31}h34M${x + 277} ${y + 31}h30" stroke="${C.line}" stroke-width="2.4"/>`,
    (x, y) => { const p = `M${x + 14} ${y + 46}H${x + 48}l10 -44l10 44H${x + 130}l9 -28l9 28H${x + 214}l8 -14l8 14H${x + 392}`; return `<path d="${p}" fill="none" stroke="${C.line}" stroke-width="2.4"/><path d="M${x + 48} ${y + 46}l10 -44l10 44M${x + 130} ${y + 46}l9 -28l9 28M${x + 214} ${y + 46}l8 -14l8 14" fill="none" stroke="${C.red}" stroke-width="3" stroke-linejoin="round"/><path d="M${x + 230} ${y + 46}H${x + 392}" stroke="${C.green}" stroke-width="3"/>${tick(x + 350, y + 26)}` + a.pulse(p, { loop: 5, from: 0.1, to: 4.8, tone: C.ice }); },
  ];
  const body = items.map(([title, lines, book, by], i) => { const [x, y] = cell[i]; return box(x, y, w, h, { op: 0.35 }) + `<rect x="${x}" y="${y + 14}" width="4" height="${h - 28}" rx="2" fill="${C.cyan}"/>` + art[i](x, y + 18) + a.t(title, x + 22, y + 117, 18, { font: "b", fill: C.cyan, track: 0.8 }) + lines.map((l, k) => a.t(l, x + 22, y + 141 + k * 22, 15.5)).join("") + `<path d="M${x + 22} ${y + 202}H${x + w - 18}" stroke="${C.line}" stroke-width="1.6"/>` + a.t(book, x + 22, y + 221, 14, { font: "b", fill: C.soft }) + a.t(by, x + 22, y + 241, 14, { fill: C.dim }); }).join("");
  return a.render(`${frame(a, { left: "PRINCIPLES // BOOK-GROUNDED", right: "4 RULES", glow: "50% 50%" })}${body}`);
}

export function telemetry(data) {
  const langs = data.languages, H = 66 + 128 + 22 + 58 + langs.length * 29 + 14 + 62, a = sheet(H, `${data.owner} on GitHub`, `${data.publicRepositories} public repositories, ${data.mergedPublicPullRequests} merged public pull requests, ${data.externalRepositoriesContributed} outside repositories contributed to. Language share: ${langs.map((l) => `${l.name} ${l.percentage.toFixed(1)}%`).join(", ")}.`);
  const cards = [[data.publicRepositories, "PUBLIC REPOSITORIES", "reported by GitHub"], [data.mergedPublicPullRequests, "MERGED PULL REQUESTS", "public GitHub search"], [data.externalRepositoriesContributed, "EXTERNAL REPOS CONTRIBUTED", "unique public repositories"]].map(([v, label, note], i) => {
    const x = 28 + i * 280; return box(x, 66, 268, 128, { op: 0.4 }) + `<rect x="${x}" y="80" width="4" height="100" rx="2" fill="${C.cyan}"/>` + a.t(String(v), x + 22, 126, 58, { font: "x" }) + a.t(label, x + 22, 156, label.length > 22 ? 14.5 : 15.5, { font: "b", fill: C.cyan, track: label.length > 22 ? 0 : 0.4 }) + a.t(note, x + 22, 178, 14, { fill: C.dim });
  }).join("");
  const y0 = 216, top = Math.max(...langs.map((l) => l.percentage)), full = 540;
  a.css += `.sh{animation:sh 5s linear infinite}@keyframes sh{from{transform:translateX(-120px)}to{transform:translateX(${full + 60}px)}}`;
  a.defs += `<linearGradient id="gl"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="fill"><stop offset="0" stop-color="#0891B2"/><stop offset="1" stop-color="${C.cyan}"/></linearGradient>`;
  const bars = langs.map((l, i) => {
    const y = y0 + 54 + i * 29, w = Math.max(6, (l.percentage / top) * full); a.defs += `<clipPath id="b${i}"><rect x="190" y="${y}" width="${n1(w)}" height="14" rx="3"/></clipPath>`;
    return a.t(l.name, 48, y + 12.5, 16, { font: "b" }) + `<rect x="190" y="${y}" width="${full}" height="14" rx="3" fill="${C.void}"/><g clip-path="url(#b${i})"><rect x="190" y="${y}" width="${full}" height="14" fill="url(#fill)"/><rect class="sh" x="190" y="${y}" width="90" height="14" fill="url(#gl)" style="animation-delay:${n1(i * 0.12)}s"/></g>` + a.t(`${l.percentage.toFixed(1)}%`, 836, y + 12.5, 16, { font: "b", fill: C.ice, anchor: "end" });
  }).join("");
  return a.render(`${frame(a, { left: "TELEMETRY // LIVE PUBLIC DATA", right: `GENERATED ${data.generatedDate} UTC`, glow: "50% 40%" })}${cards}${box(28, y0 - 4, 828, H - y0 - 74, { op: 0.35 })}${a.t("LANGUAGE DISTRIBUTION", 48, y0 + 28, 16, { font: "b", fill: C.cyan, track: 1 })}${a.t("BY GITHUB-DETECTED BYTES", 838, y0 + 28, 14, { fill: C.dim, anchor: "end" })}${strip(a, H - 66, [["GITHUB REST API", "data source"], ["OWNED REPOSITORIES", "public only"], ["SOURCE FILTER", "forks excluded"], ["DAILY REFRESH", "GitHub Actions"]], { loop: 8 })}${bars}`);
}

export function closing() {
  const H = 214, a = sheet(H, "Let’s build the system around your model", "A terminal prompt types npx devcard0707."), cmd = "npx devcard0707", L = 9, size = 24, cw = size * 0.6;
  a.css += `.ty{animation:ty ${L}s steps(${cmd.length}) infinite}@keyframes ty{0%,6%{transform:translateX(0);animation-timing-function:steps(${cmd.length})}30%,100%{transform:translateX(${n1(cmd.length * cw)}px)}}.cu{animation:cu 1s step-end infinite}@keyframes cu{50%{opacity:0}}`;
  a.defs += `<clipPath id="cm"><rect x="82" y="130" width="${n1(cmd.length * cw + 20)}" height="44"/></clipPath>`;
  return a.render(`${frame(a, { left: "CONNECT // OPEN CHANNEL", right: "ONLINE", state: C.green, glow: "50% 60%" })}
${a.t("Let’s build the system around your model.", 28, 96, 30, { font: "x" })}
${box(28, 124, 828, 58, { op: 0.45 })}${a.t("$", 50, 161, size, { font: "b", fill: C.green })}<g clip-path="url(#cm)">${a.t(cmd, 84, 161, size, { font: "b" })}<g class="ty"><rect x="84" y="132" width="${n1(cmd.length * cw + 20)}" height="42" fill="${C.void}"/><rect class="cu" x="85" y="139" width="13" height="27" fill="${C.cyan}"/></g></g>${a.t("meet me in your terminal", 836, 160, 16, { fill: C.dim, anchor: "end" })}`);
}
