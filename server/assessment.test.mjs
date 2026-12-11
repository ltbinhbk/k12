import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

const source = readFileSync(new URL("../assets/assessment.js", import.meta.url), "utf8");
const evidence = { questions: [{lesson: 7}] };
function simulate(statuses) {
  const posts = [], timers = new Set();
  let startedTimers = 0;
  const window = {};
  vm.runInNewContext(source, {
    window, AbortController, location: {protocol:"https:"},
    setTimeout() { timers.add(++startedTimers); return startedTimers; },
    clearTimeout(timer) { timers.delete(timer); },
    async fetch(url, options) {
      if (url === "/assets/assessment-config.json") {
        return Response.json({endpoint:"/api/assess", model:"sample", effort:"low", token:"sample-token"});
      }
      posts.push(options.body);
      assert.equal(timers.size, 1);
      const status = statuses[posts.length - 1];
      assert.ok(status, "unexpected extra request");
      return status === 200
        ? Response.json({status:"completed", output_text:JSON.stringify({lesson:7, feedback:"Nhận xét.", nextStep:"Ôn tập."})})
        : new Response(null, {status});
    }
  });
  return { assess:window.K12Assessment.examFeedback, posts, timers, timerCount:() => startedTimers };
}

test("a 504 retries identical evidence once with a fresh deadline", async () => {
  const run = simulate([504, 200]);
  let retries = 0;
  const report = await run.assess(evidence, () => retries++);
  assert.equal(report.lesson, 7);
  assert.equal(retries, 1);
  assert.equal(run.posts.length, 2);
  assert.equal(run.posts[0], run.posts[1]);
  assert.equal(JSON.parse(run.posts[0]).reasoning.effort, "low");
  assert.equal(run.timerCount(), 2);
  assert.equal(run.timers.size, 0);
});

test("a repeated 504 stops, and authentication and rate limits do not start another POST", async () => {
  for (const [statuses, message] of [[[504,504], /phản hồi chậm/], [[401], /khóa truy cập/], [[429], /nhiều lượt/]]) {
    const run = simulate(statuses);
    await assert.rejects(run.assess(evidence), message);
    assert.equal(run.posts.length, statuses.length);
    assert.equal(run.timers.size, 0);
  }
});
