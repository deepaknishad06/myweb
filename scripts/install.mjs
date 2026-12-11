import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const npm = process.platform === "win32" ? "npm.cmd" : "npm";

for (const directory of ["client", "server"]) {
  const result = spawnSync(npm, ["install"], {
    cwd: resolve(root, directory),
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

const patch = spawnSync(process.execPath, [resolve(root, "scripts/patch-r3f-timer.mjs")], {
  cwd: root,
  stdio: "inherit",
});
if (patch.error) throw patch.error;
if (patch.status !== 0) process.exit(patch.status ?? 1);
