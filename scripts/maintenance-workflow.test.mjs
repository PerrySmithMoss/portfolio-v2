import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("CodeQL initializes and analyzes with the same pinned action version", () => {
  const workflow = readFileSync(new URL("../.github/workflows/maintenance-checks.yml", import.meta.url), "utf8");
  const actions = [...workflow.matchAll(/github\/codeql-action\/(init|analyze)@([a-f0-9]{40})\b/g)];
  assert.deepEqual(actions.map(([, name]) => name), ["init", "analyze"]);
  assert.equal(actions[0][2], actions[1][2]);
});
