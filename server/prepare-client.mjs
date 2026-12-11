import { randomUUID } from "node:crypto";
import { readFile, rename, rm, writeFile } from "node:fs/promises";
import { parseEnv } from "node:util";
import { pathToFileURL } from "node:url";

const project = new URL("../", import.meta.url);

export function buildConfig(source, direct = false) {
  const env = parseEnv(source);
  for (const key of ["base_url", "model", "wire_api", "experimental_bearer_token"]) {
    if (!env[key]?.trim()) throw new Error("Thiếu trường " + key + " trong .env");
  }
  if (env.wire_api !== "responses") throw new Error("wire_api cần có giá trị responses");
  if (!/^[\x21-\x7e]+$/.test(env.experimental_bearer_token)) {
    throw new Error("Token trong .env chứa ký tự không hợp lệ");
  }

  const base = URL.canParse(env.base_url) && new URL(env.base_url);
  if (!base || base.protocol !== "https:" || base.username || base.password ||
      base.search || base.hash || !/^[\w./~-]+$/.test(base.pathname) ||
      !/^[a-z0-9.:[\]-]+$/i.test(base.hostname)) {
    throw new Error("base_url cần là địa chỉ HTTPS của API, chỉ gồm máy chủ, cổng và đường dẫn");
  }
  const endpoint = base.origin + base.pathname.replace(/\/+$/, "") + "/responses";
  // Grading compares a short answer to supplied criteria. Use a lighter setting
  // than long-form work on the same model, when that model supports reasoning.
  const generalEffort = env.model_reasoning_effort?.trim();
  const effort = env.assessment_reasoning_effort?.trim() ||
    (["medium", "high", "xhigh", "ultra"].includes(generalEffort) ? "low" : generalEffort);
  return {
    client: {
      endpoint: direct ? endpoint : "/api/assess",
      model: env.model.trim(),
      ...(effort && { effort }),
      token: env.experimental_bearer_token,
    },
    nginx: direct ? "return 404;\n" : [
      "proxy_set_header Host " + base.host + ";",
      "proxy_ssl_name " + base.hostname + ";",
      "proxy_pass " + endpoint + ";",
      "",
    ].join("\n"),
  };
}

// Stage under a dotfile in the same project so the web server cannot serve a partial file.
async function replaceFile(path, content, mode) {
  const tmp = new URL(".assessment-config-" + randomUUID() + ".tmp", project);
  try {
    await writeFile(tmp, content, { flag: "wx", mode });
    await rename(tmp, new URL(path, project));
  } finally {
    await rm(tmp, { force: true });
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const args = process.argv.slice(2);
    if (args.length && !(args.length === 1 && args[0] === "--direct")) {
      throw new Error("Cách dùng: node server/prepare-client.mjs [--direct]");
    }
    const { client, nginx } = buildConfig(await readFile(new URL(".env", project), "utf8"), args.length === 1);
    await replaceFile("nginx/assessment-upstream.inc", nginx, 0o644);
    await replaceFile("assets/assessment-config.json", JSON.stringify(client) + "\n", 0o644);
    console.log("Đã tạo cấu hình nhận xét AI (" + (args.length ? "kết nối trực tiếp" : "qua Nginx cùng origin") + ").");
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
  }
}
