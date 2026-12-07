import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const task = process.argv[2];
const allowedTasks = new Set(["build", "typecheck", "lint", "test"]);
if (!task || !allowedTasks.has(task)) {
  throw new Error(`Supported tasks: ${[...allowedTasks].join(", ")}`);
}

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const npm = process.platform === "win32" ? "npm.cmd" : "npm";

for (const directory of ["client", "server"]) {
  const result = spawnSync(npm, ["--prefix", resolve(root, directory), "run", task], {
    cwd: root,
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}
