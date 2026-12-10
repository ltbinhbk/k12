import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";

const read = file => readFileSync(new URL("../" + file, import.meta.url),"utf8");
const context = vm.createContext({window:{courses:{}}});
vm.runInContext(read("assets/practice-progress.js"),context);
const progress = vm.runInContext("PracticeProgress",context);

for (let grade = 0; grade <= 12; grade++) {
  test("grade " + grade + " has distinct practice and recall for every examinable lesson", () => {
    vm.runInContext(read("computer-science/data/grade-" + grade + ".js"),context);
    const course = context.window.courses[grade];
    assert.equal(course.examPairs.length,6);
    const anchors = course.examPairs.flat();
    const examined = new Set([...course.activities.map((_,i) => i+1), ...anchors.map(([n]) => n)]);
    const examPrompts = new Set([...course.activities.map(([q]) => q), ...anchors.map(([,q]) => q)]
      .map(q => q.replace(/^[>#]/,"")));
    for (const lesson of examined) {
      const pair = course.practicePairs[lesson];
      assert.equal(pair?.length,2,"missing pair for lesson " + lesson);
      assert.ok(course.lessons[lesson-1]?.title);
      assert.notEqual(pair[0][0],pair[1][0]);
      for (const row of pair) {
        assert.equal(row.length,5);
        assert.ok(row.every(value => typeof value === "string" && value.trim()));
        assert.equal(new Set(row.slice(1,4)).size,3,"repeated options for lesson " + lesson);
        assert.ok(!examPrompts.has(row[0]),"repeated exam prompt for lesson " + lesson);
      }
    }
  });
}

test("due recalls precede drafts across grades, even for kindergarten and archived attempts", () => {
  const today = new Date().setHours(0,0,0,0);
  const attempt = (id,p) => ({id,practice:p});
  const entries = [
    ["prefs",{grade:9}],
    ["exam.9.5",{history:[attempt("draft",{started:1})]}],
    ["exam.0.6",{history:[
      attempt("seen",{seen:1}), attempt("due",{started:2,finished:today-1}),
      attempt("today",{started:3,finished:today}), attempt("done",{started:1,finished:today-1,recall:{correct:false}})
    ]}],
    ["exam.12.4",{history:[attempt("other due",{started:4,finished:today-1})]}]
  ];
  assert.equal(progress.next(entries,9).attempt.id,"due");
  assert.equal(progress.next(entries,12).grade,12);
  entries[2][1].history[1].practice.recall={correct:true};
  assert.equal(progress.next(entries,9).stage,4);
  assert.equal(progress.next(entries.slice(0,3),9).attempt.id,"draft");
  assert.equal(progress.next(entries.slice(2,3),0),undefined);
});
