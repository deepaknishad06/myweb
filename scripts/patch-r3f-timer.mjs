import { readFile, readdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const distDir = resolve(process.cwd(), "client/node_modules/@react-three/fiber/dist");

const files = (await readdir(distDir)).filter((fileName) =>
  fileName.startsWith("events-") && fileName.endsWith(".js"),
);

for (const fileName of files) {
  const filePath = resolve(distDir, fileName);
  let source = await readFile(filePath, "utf8");
  source = source.replaceAll(
    "new THREE__namespace.Clock()",
    "Object.assign(new THREE__namespace.Timer(), { elapsedTime: 0, oldTime: 0, running: false, start() { this.running = true; this.reset(); }, stop() { this.running = false; }, getElapsedTime() { return this.getElapsed(); } })",
  );
  source = source.replaceAll(
    "clock: new THREE__namespace.Timer(),",
    "clock: Object.assign(new THREE__namespace.Timer(), { elapsedTime: 0, oldTime: 0, running: false, start() { this.running = true; this.reset(); }, stop() { this.running = false; }, getElapsedTime() { return this.getElapsed(); } }),",
  );
  source = source.replaceAll(
    "new THREE.Clock()",
    "Object.assign(new THREE.Timer(), { elapsedTime: 0, oldTime: 0, running: false, start() { this.running = true; this.reset(); }, stop() { this.running = false; }, getElapsedTime() { return this.getElapsed(); } })",
  );
  source = source.replaceAll(
    "clock: new THREE.Timer(),",
    "clock: Object.assign(new THREE.Timer(), { elapsedTime: 0, oldTime: 0, running: false, start() { this.running = true; this.reset(); }, stop() { this.running = false; }, getElapsedTime() { return this.getElapsed(); } }),",
  );

  const oldUpdate = "  let delta = state.clock.getDelta();";
  const timerUpdate =
    "  if (typeof state.clock.update === 'function' && typeof timestamp === 'number') state.clock.update(timestamp);\n" +
    "  state.clock.elapsedTime = typeof state.clock.getElapsed === 'function' ? state.clock.getElapsed() : state.clock.elapsedTime;\n" +
    "  let delta = state.clock.getDelta();";
  source = source.replaceAll(oldUpdate, timerUpdate);

  await writeFile(filePath, source, "utf8");
}

const rapierDir = resolve(process.cwd(), "client/node_modules/@react-three/rapier/dist");
for (const fileName of [
  "react-three-rapier.esm.js",
  "react-three-rapier.cjs.prod.js",
  "react-three-rapier.cjs.dev.js",
]) {
  const filePath = resolve(rapierDir, fileName);
  let source = await readFile(filePath, "utf8");
  source = source.replaceAll("await r.init();", "await r.init({});");
  await writeFile(filePath, source, "utf8");
}
