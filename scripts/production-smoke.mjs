import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";

const publicOrigin = process.env.MAINTENANCE_PUBLIC_ORIGIN ?? "https://www.perrysmithmoss.com";
const deploymentPattern = process.env.MAINTENANCE_DEPLOYMENT_PATTERN ??
  String.raw`^https://portfolio-v2-vjzq-[a-z0-9]+-perrysmithmoss-projects\.vercel\.app$`;

export async function checkProjectsPage(origin, identity, request = fetch) {
  const response = await request(new URL("/projects", origin), {
    redirect: "manual",
    cache: "no-store",
    signal: AbortSignal.timeout(8_000),
  });
  assert.equal(response.status, 200, "Projects page did not return HTTP 200");
  assert.match(response.headers.get("content-type") ?? "", /^text\/html(?:;|$)/i);
  assert.equal(response.headers.get("x-app-revision"), identity.revision, "Projects page serves a different Git revision");
  assert.equal(response.headers.get("x-app-deployment"), identity.host, "Projects page serves a different deployment");
  const html = await response.text();
  assert.ok(/<h1\b[^>]*>Projects<\/h1>/.test(html), "Projects heading missing");
  assert.ok(/<h4\b[^>]*>Vordian<\/h4>/.test(html), "Featured project missing");
}

export async function verifyDeployment(deploymentUrl, revision, request = fetch) {
  assert.match(deploymentUrl ?? "", new RegExp(`^(?:${deploymentPattern})$`), "Unexpected deployment URL");
  assert.match(revision ?? "", /^[a-f0-9]{40}$/, "Expected a full Git commit SHA");
  const deployment = new URL(deploymentUrl);
  assert.equal(deployment.origin, deploymentUrl, "Expected an immutable HTTPS origin");
  assert.equal(deployment.protocol, "https:");
  const identity = { revision, host: deployment.hostname };
  await checkProjectsPage(deploymentUrl, identity, request);
  await checkProjectsPage(publicOrigin, identity, request);
  return { result: "passed", revision, deploymentUrl, origin: publicOrigin };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  verifyDeployment(...process.argv.slice(2, 4)).then(
    (result) => console.log(JSON.stringify(result)),
    (error) => {
      console.error(error.message);
      process.exitCode = 1;
    },
  );
}
