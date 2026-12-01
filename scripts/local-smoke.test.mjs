import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import test from "node:test";
import { checkProjectsPage } from "./production-smoke.mjs";

test("a fresh production build serves the portfolio projects page and release headers", { timeout: 40_000 }, async (t) => {
  const origin = "http://127.0.0.1:3010";
  const server = spawn(process.execPath, [
    "node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", "3010",
  ], { stdio: "inherit" });
  const stopped = new Promise((resolve, reject) => {
    server.once("error", reject);
    server.once("close", resolve);
  });
  t.after(async () => {
    server.kill();
    await stopped;
  });
  const started = await Promise.race([
    (async () => {
      for (let attempt = 0; attempt < 100; attempt++) {
        try {
          await fetch(origin, { redirect: "manual", signal: AbortSignal.timeout(1_000) });
          return true;
        } catch {
          await delay(100);
        }
      }
      return false;
    })(),
    stopped.then(() => false),
  ]);
  if (!started) throw Error("Portfolio server did not start");
  await checkProjectsPage(origin, {
    revision: process.env.VERCEL_GIT_COMMIT_SHA,
    host: process.env.VERCEL_URL,
  });
});
