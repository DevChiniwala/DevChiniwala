<!--
  DevChiniwala / DevChiniwala
  Applied AI systems portfolio · cyan on near-black
-->

<a href="https://github.com/DevChiniwala">
  <img src="./assets/hud/banner.svg" alt="Dev Chiniwala. I build what AI runs on. I don't treat the model as the product, I build the systems around it. A small model feeds ten live panels: memory, evals, agents, tracing, infra, retrieval, context, voice, MCP and guardrails. Systems in motion: build, instrument, evaluate, improve. 4x hackathons." width="100%"/>
</a>

<p align="center">
  <a href="https://www.linkedin.com/in/dev-chiniwala/"><code>LinkedIn</code></a>
  · <a href="https://x.com/DevChiniwala"><code>X / Twitter</code></a>
  · <a href="mailto:dev.chiniwala@gmail.com"><code>Email</code></a>
  · <a href="https://devchiniwala.vercel.app/"><code>Website</code></a>
  · <a href="https://github.com/DevChiniwala?tab=repositories"><code>Repositories</code></a>
</p>

## 01 / Flagship systems

Two public systems showing how I approach production AI: integrate what parallel agents build, and instrument the runtime.

### 01 — ATLAS / Agent integration

<a href="https://github.com/DevChiniwala/atlas">
  <img src="./assets/hud/atlas.svg" alt="ATLAS. Two agent branches meet at a check. The pair that conflicts is blocked with CONTRACT_BREAK, and the pair that agrees lands. A terminal runs atlas preflight A B. Local-first, Apache-2.0. Stages: detect, coordinate, verify, land." width="100%"/>
</a>

**Two agents can both be right and still break the code together.** ATLAS is a local-first control plane for parallel coding agents. It checks the combined result for broken TypeScript contracts, verifies it in an isolated container, and lets it land only with a matching receipt.

[Repository](https://github.com/DevChiniwala/atlas) · [Live site](https://atlas-agent-infrastructure.dev-chiniwala.chatgpt.site) · [Releases](https://github.com/DevChiniwala/atlas/releases)<br/>
<code>Go</code> <code>TypeScript</code> <code>SQLite</code> <code>Docker</code> <code>MCP</code>

### 02 — ControlSurface / Agent production engineering

<a href="https://github.com/DevChiniwala/ControlSurface">
  <img src="./assets/hud/controlsurface.svg" alt="ControlSurface. A live trace with a repeating failure, then AgentRunGraph, failure intelligence, regression cases and release gates that move from block to pass. v0.1.0-rc.1, self-hosted, Apache-2.0." width="100%"/>
</a>

**Production failures should become reusable engineering evidence.** ControlSurface derives agent execution structure from traces, turns recurring failures into reviewed regression cases, and attaches deterministic evidence to release decisions.

[Repository](https://github.com/DevChiniwala/ControlSurface) · [Architecture](https://github.com/DevChiniwala/ControlSurface/blob/main/ARCHITECTURE.md) · [v0.1.0-rc.1](https://github.com/DevChiniwala/ControlSurface/releases/tag/v0.1.0-rc.1)<br/>
<code>Python</code> <code>OpenTelemetry</code> <code>PostgreSQL</code> <code>ClickHouse</code> <code>Next.js</code> <code>Docker Compose</code>

## 02 / Applied systems

The systems around them: preserve changing state, verify generated intelligence, keep work running between conversations, and adapt to each learner.

### 03 — MNEMOS / Temporal memory

<a href="https://github.com/DevChiniwala/MNEMOS">
  <img src="./assets/hud/mnemos.svg" alt="MNEMOS. Add, update, delete and no-op run in turn over two timelines, observed time and valid time. Six-signal retrieval, knowledge graph, FSRS and sleep consolidation. MIT license." width="100%"/>
</a>

**Memory should preserve both change and provenance.** MNEMOS resolves new facts through explicit lifecycle operations, combines six retrieval signals, and keeps context bounded through consolidation, decay, and token-aware packing.

[Repository](https://github.com/DevChiniwala/MNEMOS) · [Package metadata](https://github.com/DevChiniwala/MNEMOS/blob/main/pyproject.toml) · [Documentation](https://github.com/DevChiniwala/MNEMOS/tree/main/docs)<br/>
<code>Python</code> <code>MCP</code> <code>FastAPI</code> <code>Neo4j</code> <code>FAISS</code> <code>RAGAS</code>

### 04 — CortexOS / Verified intelligence

<a href="https://github.com/DevChiniwala/CortexOS">
  <img src="./assets/hud/cortexos.svg" alt="CortexOS. Sources feed agents, then a Rust check keeps exact, normalized and fuzzy matches and drops a claim with no source. Local application: Tauri and React, SQLite, Rust and Tokio. Apache-2.0." width="100%"/>
</a>

**Generated intelligence is useful when its claims can be inspected.** CortexOS combines multi-agent research with a deterministic Rust verification path and a local Tauri application backed by SQLite.

[Repository](https://github.com/DevChiniwala/CortexOS) · [Frontend manifest](https://github.com/DevChiniwala/CortexOS/blob/main/package.json) · [Rust core](https://github.com/DevChiniwala/CortexOS/blob/main/src-tauri/Cargo.toml)<br/>
<code>React</code> <code>TypeScript</code> <code>Tauri</code> <code>Rust</code> <code>Tokio</code> <code>SQLite</code>

### 05 — HeyClara / Always-on personal agent

<a href="https://github.com/DevChiniwala/HeyClara">
  <img src="./assets/hud/heyclara.svg" alt="HeyClara. A clock starts a job, an agent works in a saved workspace, then delivers to Telegram, Slack, voice and SMS. Durable jobs, audit records, two-stage memory and failover. v0.4.4, MIT." width="100%"/>
</a>

**A personal agent should continue useful work between conversations.** HeyClara runs scheduled jobs with persistent workspaces, consolidates memory in two stages, and exposes shared MCP tools across Telegram, Slack, voice, and SMS.

[Repository](https://github.com/DevChiniwala/HeyClara) · [npm package](https://www.npmjs.com/package/@devchiniwala/heyclara) · [Documentation](https://github.com/DevChiniwala/HeyClara/tree/main/docs)<br/>
<code>Bun</code> <code>TypeScript</code> <code>Claude Agent SDK</code> <code>MCP</code> <code>PostgreSQL</code> <code>Zod</code>

### 06 — VYGOT / Adaptive learning

<img src="./assets/hud/vygot.svg" alt="VYGOT. A loop between learner signals, adaptation and the next instruction step. Private team project, launch upcoming." width="100%"/>

VYGOT is a private team project exploring personalized learning intelligence. Product and implementation details remain limited until its public launch.

## 03 / System portfolio

<img src="./assets/hud/portfolio.svg" alt="Six systems and the job each owns. ATLAS integrates, ControlSurface operates, MNEMOS remembers, CortexOS verifies, HeyClara acts, VYGOT teaches." width="100%"/>

Each project is an independent system. The map describes the engineering surface each one owns without implying a shared runtime.

## 04 / Open-source engineering

I have contributed **70+ merged pull requests** across AI infrastructure, developer tooling, retrieval systems, data platforms, and cross-platform reliability.

| Selected contribution | Engineering change |
|---|---|
| [Reticle #1286](https://github.com/reticlehq/reticle/pull/1286) | Preserved declared network URLs through browser action replay. |
| [ChunkHound #419](https://github.com/chunkhound/chunkhound/pull/419) | Replaced embedding full-table scans with targeted SQL. |
| [HelixDB #1164](https://github.com/HelixDB/helix-db/pull/1164) | Validated signed 64-bit values across generated SDKs. |
| [DataMind #21](https://github.com/OpenDCAI/DataMind/pull/21) | Redacted secrets from audit errors. |

[Browse all merged contributions →](https://github.com/search?q=is%3Apr+author%3ADevChiniwala+is%3Amerged&type=pullrequests)

## 05 / AI systems stack

<img src="./assets/hud/stack.svg" alt="Languages and core: Python, Rust, C++, TypeScript, Go, Lua, SQL. Models and AI: PyTorch, TensorFlow, CUDA, JAX, Triton, ONNX, Hugging Face, OpenAI, Anthropic, Gemini. Agents and context: Claude Agent SDK, MCP, RAG, BM25, tool calling, hybrid retrieval, knowledge graphs, model evaluation, evidence-backed routing. Runtime and product: Ray, FastAPI, vLLM, SGLang, Docker, Kubernetes, MLflow, Jupyter, React, Next.js, Tauri. Data and memory: PostgreSQL, ClickHouse, Neo4j, SQLite, Redis, temporal state, bounded context. Infrastructure and reliability: Terraform, GCP, AWS, Linux, Git, GitHub Actions, Docker Compose, Playwright, OpenTelemetry, regression tests, release gates, observability, incident intelligence." width="100%"/>

## 06 / Engineering principles

<img src="./assets/hud/principles.svg" alt="Four principles, each with its book: reduce apparent complexity, design for evolution, shorten the feedback loop, turn failure into knowledge." width="100%"/>

The panel paraphrases ideas from [A Philosophy of Software Design](https://web.stanford.edu/~ouster/cgi-bin/book.php), [Designing Data-Intensive Applications](https://dataintensive.net/), [Accelerate](https://itrevolution.com/product/accelerate/), and [Site Reliability Engineering](https://sre.google/books/).

## 07 / Live GitHub telemetry

<a href="https://github.com/DevChiniwala?tab=repositories">
  <img src="./assets/telemetry.svg" alt="Daily generated public GitHub telemetry for DevChiniwala" width="100%"/>
</a>

Generated daily from GitHub's public REST API. Repository and contribution counts are scoped in the panel; language share uses owned, non-fork public repositories. [Generator](./scripts/update-profile-telemetry.mjs) · [Workflow](./.github/workflows/update-profile-telemetry.yml)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/DevChiniwala/DevChiniwala/output/github-snake-dark.svg"/>
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/DevChiniwala/DevChiniwala/output/github-snake.svg"/>
  <img alt="Dev Chiniwala contribution activity" src="https://raw.githubusercontent.com/DevChiniwala/DevChiniwala/output/github-snake-dark.svg" width="100%"/>
</picture>

## 08 / Connect

<p align="center">I build the systems around AI models: data, memory, evaluation, runtimes, and product delivery.</p>

<a href="mailto:dev.chiniwala@gmail.com">
  <img src="./assets/hud/closing.svg" alt="Let's build the system around your model. A terminal types npx devcard0707." width="100%"/>
</a>

```bash
npx devcard0707
```

<p align="center">
  <a href="https://www.linkedin.com/in/dev-chiniwala/"><code>LinkedIn</code></a>
  · <a href="https://x.com/DevChiniwala"><code>X / Twitter</code></a>
  · <a href="mailto:dev.chiniwala@gmail.com"><code>Email</code></a>
  · <a href="https://github.com/DevChiniwala"><code>GitHub</code></a>
</p>
<!-- end profile -->
