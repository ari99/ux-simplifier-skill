import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { optionsForRoute, parseArgs } from "./capture.mjs";

const script = fileURLToPath(new URL("./capture.mjs", import.meta.url));
const args = (...flags) => parseArgs(["node", script, ...flags]);

test("captures extra tabs only when requested or inventory is enabled", () => {
  assert.equal(args("--route", "/a").tabs, false);
  assert.equal(args("--route", "/a", "--tabs").tabs, true);
  assert.equal(args("--route", "/a", "--inventory").tabs, true);
  assert.equal(args("--route", "/a", "--inventory", "--no-tabs").tabs, false);
  assert.equal(args("--route", "/a", "--no-tabs", "--tabs").tabs, true);
});

test("keeps single-route state, flow and click options compatible", () => {
  const options = args("--route", "/a", "--state", "Dialog=button", "--flow", "Steps=button -> a", "--click", "a");
  const selected = optionsForRoute(options, "/a");
  assert.equal(selected.states[0].selector, "button");
  assert.deepEqual(selected.flows[0].steps, ["button", "a"]);
  assert.equal(selected.click, "a");
});

test("routes state, flow and click options only to their exact routes", () => {
  const route = "/a?mode=all#details";
  const options = args(
    "--route", route, "--route", "/b",
    "--state-for", `${route}::Dialog=button[data-id="x"]`,
    "--flow-for", "/b::Steps=button -> a",
    "--click-for", "/b::a",
  );
  const first = optionsForRoute(options, route);
  const second = optionsForRoute(options, "/b");
  assert.equal(first.states[0].selector, 'button[data-id="x"]');
  assert.deepEqual(first.flows, []);
  assert.equal(first.click, null);
  assert.deepEqual(second.states, []);
  assert.deepEqual(second.flows[0].steps, ["button", "a"]);
  assert.equal(second.click, "a");
});

test("rejects ambiguous and invalid interaction options before capture", () => {
  for (const [flag, value] of [["--state", "Dialog=button"], ["--flow", "Steps=button"], ["--click", "a"]]) {
    assert.throws(() => args("--route", "/a", "--route", "/b", flag, value), /requires a single route/);
  }
  assert.throws(() => args("--route", "/a", "--state-for", "/b::Dialog=button"), /does not match a --route/);
  assert.throws(() => args("--route", "/a", "--state-for", "/a::Dialog="), /css selector/);
  assert.throws(() => args("--route", "/a", "--flow-for", "/a::=button"), /needs/);
  assert.throws(() => args("--route", "/a", "--click-for", "/a::"), /needs/);
  assert.throws(() => args("--route", "/a", "--click", "a", "--click-for", "/a::button"), /Only one click/);

  const result = spawnSync(process.execPath, [script, "--route", "/a", "--route", "/b", "--state", "Dialog=button"], { encoding: "utf8" });
  assert.equal(result.status, 2);
  assert.match(result.stderr, /requires a single route/);
});

test("captures a requested state only on its route and skips unrequested tabs", async () => {
  const output = mkdtempSync(path.join(tmpdir(), "ui-capture-test-"));
  const server = createServer((request, response) => {
    if (request.url === "/favicon.ico") {
      response.writeHead(204).end();
      return;
    }
    response.writeHead(200, { "content-type": "text/html" });
    response.end(`<!doctype html><html lang="en" data-theme="light"><head><title>Fixture</title></head>
      <body><main><h1>Fixture</h1><p>Test page</p>
      <button id="open" onclick="document.getElementById('panel').hidden = false">Open</button>
      <div id="panel" hidden>Opened</div>
      <button role="tab" aria-selected="true">First</button><button role="tab">Second</button>
      </main></body></html>`);
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  try {
    const port = server.address().port;
    const child = spawn(process.execPath, [
      script, "--base", `http://127.0.0.1:${port}`, "--route", "/a", "--route", "/b",
      "--widths", "375", "--out", output, "--state-for", "/a::Panel=button#open",
    ]);
    let errors = "";
    child.stderr.on("data", (chunk) => { errors += chunk; });
    const status = await new Promise((resolve, reject) => {
      child.on("error", reject);
      child.on("close", resolve);
    });
    assert.equal(status, 0, errors);
    const first = JSON.parse(readFileSync(path.join(output, "a.checks.json"), "utf8"))[0];
    const second = JSON.parse(readFileSync(path.join(output, "b.checks.json"), "utf8"))[0];
    assert.deepEqual(first.states.map((state) => state.name), ["Panel"]);
    assert.deepEqual(first.states[0].failures, []);
    assert.deepEqual(second.states, []);
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
    rmSync(output, { recursive: true, force: true });
  }
});
