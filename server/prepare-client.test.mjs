import assert from "node:assert/strict";
import test from "node:test";
import { buildConfig } from "./prepare-client.mjs";

const settings = [
  'base_url="https://llm.example:8443/gateway/v1/"',
  "wire_api=responses",
  "model=classroom",
  "experimental_bearer_token=example-token",
  "model_reasoning_effort=high",
  "unrelated_private_setting=unused",
].join("\n");

test("relay uses a fixed upstream and publishes only the required client settings", () => {
  const { client, nginx } = buildConfig(settings);
  assert.deepEqual(client, {
    endpoint: "/api/assess", model: "classroom", effort: "low", token: "example-token",
  });
  assert.equal(nginx, [
    "proxy_set_header Host llm.example:8443;",
    "proxy_ssl_name llm.example;",
    "proxy_pass https://llm.example:8443/gateway/v1/responses;",
    "",
  ].join("\n"));
});

test("assessment-specific effort takes precedence and untuned models omit reasoning", () => {
  assert.equal(buildConfig(settings.replace("effort=high", "effort=ultra")).client.effort, "low");
  assert.equal(buildConfig(settings + "\nassessment_reasoning_effort=medium").client.effort, "medium");
  assert.equal(buildConfig(settings.replace("effort=high", "effort=minimal")).client.effort, "minimal");
  assert.equal(buildConfig(settings.replace("model_reasoning_effort=high", "")).client.effort, undefined);
});

test("direct mode uses the full Responses URL and closes the relay", () => {
  const { client, nginx } = buildConfig(settings.replace("model_reasoning_effort=high", ""), true);
  assert.equal(client.endpoint, "https://llm.example:8443/gateway/v1/responses");
  assert.ok(!Object.hasOwn(client, "effort"));
  assert.equal(nginx, "return 404;\n");
});

test("incomplete configuration, other protocols and ambiguous upstreams fail before writing", () => {
  for (const invalid of [
    settings.replace("wire_api=responses", "wire_api=chat"),
    settings.replace("example-token", ""),
    settings.replace("https://", "http://"),
    settings.replace("llm.example", "user:password@llm.example"),
    settings.replace("/gateway/v1/", "/gateway/?other=1"),
    settings.replace("/gateway/v1/", "/gateway/$uri"),
  ]) assert.throws(() => buildConfig(invalid));
});
