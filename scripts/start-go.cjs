const { existsSync } = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const bin = path.resolve(__dirname, "../.expo/runtime/node_modules/node-win-x64/bin");
const localNode = path.join(bin, "node.exe");
const useLocal = process.platform === "win32" && existsSync(localNode);
if (useLocal) process.env.PATH = bin + path.delimiter + process.env.PATH;

const result = spawnSync(useLocal ? localNode : process.execPath, [
  path.resolve(__dirname, "../node_modules/expo/bin/cli"),
  "start", "--go", "--lan", "--port", "8058", ...process.argv.slice(2),
], { stdio: "inherit" });
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
