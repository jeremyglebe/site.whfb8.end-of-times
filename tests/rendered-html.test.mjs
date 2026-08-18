import assert from "node:assert/strict";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("renders the campaign home page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /The End of Times/);
  assert.match(html, /The story is written/);
  assert.match(html, /The outcome is not/);
  assert.match(html, /Nagash/);
  assert.match(html, /The Revolt of Mallobaude/);
  assert.match(html, /\/og\.png/);
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|react-loading-skeleton/);
});

test("renders the sourced Nagash research ledger", async () => {
  const response = await render("/research/nagash");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /An Accursed Alliance/);
  assert.match(html, /NAG-C1-E08/);
  assert.match(html, /The Battle of La Maisontaal/);
  assert.match(html, /Nagash Book II[\s\S]{0,80}PDF pp\. 67–73/);
  assert.match(html, /Questions before branching/);
  assert.doesNotMatch(html, /\/og\.png/);
});
