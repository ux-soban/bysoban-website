// Runs the contact function against a fake Discord. Nothing is sent.
import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { POST } from "../api/contact.js";

const lead = { name: "Test Person", email: "test@example.com", whatsapp: "", timeline: "", projectType: "Website Design", package: "", message: "Hello" };
const realFetch = globalThis.fetch, realError = console.error;
let sent, logs, answer;

beforeEach(() => {
  sent = []; logs = []; answer = async () => new Response(null, { status: 204 });
  process.env.DISCORD_WEBHOOK_URL = "https://discord.invalid/secret-token";
  globalThis.fetch = (url, init) => { sent.push({ url, body: JSON.parse(init.body) }); return answer(); };
  console.error = (...a) => logs.push(a.join(" "));
});
afterEach(() => { globalThis.fetch = realFetch; console.error = realError; });

const post = (body, headers = {}) =>
  POST(new Request("https://www.bysoban.com/api/contact", {
    method: "POST",
    headers: { host: "www.bysoban.com", origin: "https://www.bysoban.com", ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  }));

test("a complete message is passed on once", async () => {
  const res = await post(lead);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
  assert.equal(sent.length, 1);
  assert.equal(sent[0].body.embeds[0].description, "Hello");
});

test("an empty message still arrives, without blank fields Discord would refuse", async () => {
  assert.equal((await post({ ...lead, message: "" })).status, 200);
  const embed = sent[0].body.embeds[0];
  assert.ok(embed.description && embed.fields.every((f) => f.name && f.value));
});

test("a 4,000 character message fits Discord's limits", async () => {
  assert.equal((await post({ ...lead, message: "x".repeat(4000) })).status, 200);
  const embed = sent[0].body.embeds[0];
  assert.ok(embed.description.length <= 4096 && embed.fields.every((f) => f.value.length <= 1024));
});

test("invalid input is refused and not sent", async () => {
  for (const bad of [{ ...lead, name: " " }, { ...lead, email: "nope" }, { ...lead, message: "x".repeat(4001) }, null, "not json"]) {
    assert.equal((await post(bad)).status, 400);
  }
  assert.equal((await post("x".repeat(20001))).status, 413);
  assert.equal((await post(lead, { origin: "https://elsewhere.example" })).status, 403);
  assert.equal(sent.length, 0);
});

test("a refusal by Discord is reported as a failure", async () => {
  for (const status of [400, 404, 429, 500]) {
    answer = async () => new Response(null, { status });
    assert.equal((await post(lead)).status, 502);
  }
});

test("a timeout is a failure and the webhook address stays out of the logs", async () => {
  answer = async () => { throw new DOMException("https://discord.invalid/secret-token", "TimeoutError"); };
  assert.equal((await post(lead)).status, 502);
  assert.ok(!logs.join().includes("secret-token"));
});

test("without the environment variable nothing pretends to work", async () => {
  delete process.env.DISCORD_WEBHOOK_URL;
  assert.equal((await post(lead)).status, 503);
  assert.equal(sent.length, 0);
});
