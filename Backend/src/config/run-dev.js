import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { createConnection } from "node:net";
import "./data-source.js";

const port = Number(process.env.PORT || 3000);

function portIsOccupied() {
  return new Promise((resolve) => {
    const socket = createConnection({ host: "127.0.0.1", port });
    socket.once("connect", () => {
      socket.destroy();
      resolve(true);
    });
    socket.once("error", () => resolve(false));
    socket.setTimeout(1000, () => {
      socket.destroy();
      resolve(true);
    });
  });
}

async function queueLessIsRunning() {
  try {
    const response = await fetch(`http://127.0.0.1:${port}/api/health`, {
      signal: AbortSignal.timeout(1000),
      redirect: "error",
    });
    if (!response.ok) return false;
    const { status, message } = await response.json();
    return status === "ok" && message === "QueueLess backend is running";
  } catch {
    return false;
  }
}

if (await portIsOccupied()) {
  if (await queueLessIsRunning()) {
    console.log(`QueueLess is already running on port ${port}.`);
  } else {
    console.error(`Port ${port} is already in use. QueueLess did not start a second server.`);
    process.exitCode = 1;
  }
} else {
  const require = createRequire(import.meta.url);
  const watcher = spawn(process.execPath, [
    require.resolve("nodemon/bin/nodemon.js"),
    "--exitcrash",
    "src/server.js",
  ], { stdio: "inherit", windowsHide: true });
  watcher.once("error", (error) => {
    console.error(`Could not start the QueueLess watcher. ${error.message}`);
    process.exitCode = 1;
  });
  watcher.once("exit", (code) => {
    if (code !== null) process.exitCode = code;
  });
}
