import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import test from "node:test";
import vm from "node:vm";

const read = file => readFileSync(new URL("../" + file, import.meta.url), "utf8");
const home = read("index.html");
const script = read("labs/labs.js");
const catalog = "https://portal.pamcloud.vn/dts/catalog/";

function openLab(search) {
  const external = {hidden: true}, heading = {}, frames = [];
  const main = {replaceChildren: (...nodes) => frames.push(...nodes)};
  const document = {
    querySelector: selector => ({h1: heading, main})[selector],
    getElementById: id => id === "external" && external,
    createElement: tag => ({tag})
  };
  vm.runInNewContext(script, {document, location: {search}, URLSearchParams});
  return {external, heading, frames};
}

test("Each lab card opens one subject and keeps profile parameters out of both PAMCloud URLs", () => {
  const links = Array.from(home.matchAll(/href="labs\/index\.html\?scene=([^"]+)"/g), m => m[1]);
  const subjects = {
    "chemistry-lab": "Hóa học",
    "physics-lab": "Vật lý",
    "biology-lab": "Sinh học",
    "solar-system": "Hệ Mặt Trời"
  };
  assert.deepEqual(links.sort(), Object.keys(subjects).sort());
  for (const scene of links) {
    const {external, heading, frames} = openLab("?scene=" + scene + "&ho-so=example&group=other");
    assert.equal(heading.textContent, subjects[scene]);
    assert.equal(frames.length, 1);
    const [frame] = frames;
    assert.equal(frame.tag, "iframe");
    assert.equal(frame.src, catalog + "?scene=" + scene);
    assert.equal(frame.referrerPolicy, "no-referrer");
    assert.ok(frame.title.includes(subjects[scene]));
    assert.equal(external.hidden, false);
    assert.equal(external.href, catalog + "?group=Gi%C3%A1o+d%E1%BB%A5c&scene=" + scene);
  }
});

test("Missing or unknown scenes leave the return link and load no lab", () => {
  for (const search of ["", "?scene=unknown", "?scene=constructor", "?scene=chemistry-lab%26extra"]) {
    const {external, frames} = openLab(search);
    assert.equal(frames.length, 0);
    assert.equal(external.hidden, true);
  }
  assert.ok(read("labs/index.html").includes('href="../index.html#phong-thi-nghiem"'));
});
