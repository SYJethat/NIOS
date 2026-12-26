import { spawn } from "node:child_process";
import path from "node:path";

const mode = process.argv[2] === "start" ? "start" : "dev";
const root = process.cwd();

function launch(name, dir) {
  const child = spawn("npm", ["run", mode], {
    cwd: path.join(root, dir),
    stdio: ["inherit", "pipe", "pipe"],
    env: process.env,
  });

  const prefix = `[${name}] `;
  child.stdout.on("data", (d) => {
    for (const line of d.toString().split(/\r?\n/)) {
      if (line) console.log(`${prefix}${line}`);
    }
  });
  child.stderr.on("data", (d) => {
    for (const line of d.toString().split(/\r?\n/)) {
      if (line) console.error(`${prefix}${line}`);
    }
  });

  child.on("exit", (code) => {
    console.log(`${prefix}exited with code ${code ?? 0}`);
  });

  return child;
}

const backend = launch("backend:4100", "nios-backend");
const frontend = launch("frontend:3000", "nios-web");

function shutdown() {
  backend.kill("SIGTERM");
  frontend.kill("SIGTERM");
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
