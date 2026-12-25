// Redraw every panel that does not depend on live data: node scripts/hud/build.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { banner } from "./banner.mjs";
import { closing, portfolio, principles, stack } from "./panels.mjs";
import { atlas, controlSurface } from "./projects.mjs";
import { cortexos, heyclara, mnemos, vygot } from "./systems.mjs";

const dir = new URL("../../assets/hud/", import.meta.url);
mkdirSync(dir, { recursive: true });
const panels = { banner, atlas, controlsurface: controlSurface, mnemos, cortexos, heyclara, vygot, portfolio, stack, principles, closing };
for (const [name, draw] of Object.entries(panels)) writeFileSync(new URL(`${name}.svg`, dir), draw());
