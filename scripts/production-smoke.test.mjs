import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { verifyDeployment } from "./production-smoke.mjs";

const revision = "a".repeat(40);
const host = "portfolio-v2-vjzq-fixture-perrysmithmoss-projects.vercel.app";
const deployment = "https://" + host;
const production = "https://www.perrysmithmoss.com";
const page = "<h1>Projects</h1><h4>Vordian</h4>";

function projectsResponse({ sha = revision, deploymentHost = host, html = page, status = 200 } = {}) {
  return new Response(html, {
    status,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "x-app-revision": sha,
      "x-app-deployment": deploymentHost,
    },
  });
}

test("the production smoke verifies the immutable deployment before checking the public alias", async () => {
  const urls = [];
  assert.deepEqual(await verifyDeployment(deployment, revision, (url, options) => {
    urls.push(url.href);
    assert.equal(options.redirect, "manual");
    return projectsResponse();
  }), { result: "passed", revision, deploymentUrl: deployment, origin: production });
  assert.deepEqual(urls, [deployment + "/projects", production + "/projects"]);
});

test("the production smoke rejects a moved alias, a stale revision and a broken page", async () => {
  for (const [response, reason] of [
    [{ deploymentHost: "other.vercel.app" }, /different deployment/],
    [{ sha: "b".repeat(40) }, /different Git revision/],
    [{ status: 307 }, /did not return HTTP 200/],
    [{ html: "<h1>Projects</h1>" }, /Featured project missing/],
  ]) {
    await assert.rejects(
      verifyDeployment(deployment, revision, (url) => projectsResponse(url.origin === production ? response : {})),
      reason,
    );
  }
});

test("the production smoke rejects malformed release inputs before making a request", async () => {
  const unexpectedRequest = () => { throw Error("Unexpected request"); };
  await assert.rejects(verifyDeployment(production, revision, unexpectedRequest), /Unexpected deployment URL/);
  await assert.rejects(verifyDeployment(deployment, "abcd", unexpectedRequest), /full Git commit SHA/);
});

test("the hosted smoke command exits nonzero when the release input is invalid", () => {
  const script = fileURLToPath(new URL("./production-smoke.mjs", import.meta.url));
  const result = spawnSync(process.execPath, [script, deployment, "not-a-revision"], { encoding: "utf8" });
  assert.equal(result.status, 1, result.stderr);
  assert.match(result.stderr, /full Git commit SHA/);
  assert.equal(result.stdout, "");
});
