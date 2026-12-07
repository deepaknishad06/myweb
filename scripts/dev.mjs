import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const npm = process.platform === "win32" ? "npm.cmd" : "npm";
const children = ["server", "client"].map((directory) =>
  spawn(npm, ["--prefix", resolve(root, directory), "run", "dev"], {
    stdio: "inherit",
    shell: process.platform === "win32",
  }),
);
let stopping = false;

function stopChildren() {
  if (stopping) return;
  stopping = true;
  for (const child of children) {
    if (child.exitCode === null) child.kill();
  }
}

for (const child of children) {
  child.on("error", (error) => {
    console.error("Could not start a development process:", error);
    stopChildren();
    process.exitCode = 1;
  });
  child.on("exit", (code) => {
    if (!stopping && code !== 0) {
      process.exitCode = code ?? 1;
      stopChildren();
    }
  });
}

process.on("SIGINT", stopChildren);
process.on("SIGTERM", stopChildren);
