import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";
import english from "../english/curriculum.js";
import speakingSituations from "../english/situations.js";

const file = path => new URL("../" + path, import.meta.url);
const source = path => readFileSync(file(path), "utf8");
const context = vm.createContext({ window: { courses: {} } });
for (const path of ["ai/curriculum.js", "ai/workshops.js", "ai/practice.js", "computer-science/code-lab.js", "computer-science/lesson-labs.js"]) {
  vm.runInContext(source(path), context, { filename: path });
}
const { aiCourse, aiWorkshops, aiPractice, initialProgram, codeLabLanguage } =
  vm.runInContext("({ aiCourse, aiWorkshops, aiPractice, initialProgram, codeLabLanguage })", context);
const grades = Array.from({length:13}, (_, g) => {
  const path = "computer-science/data/grade-" + g + ".js";
  vm.runInContext(source(path), context, { filename: path });
  return context.window.courses[g];
});
const { lessons, activity } = english;

function present(text, id) {
  assert.equal(typeof text, "string", id);
  assert.ok(text.trim(), id);
}
function unique(values, id) {
  const seen = new Set();
  for (const value of values) {
    present(value, id);
    const key = value.trim().normalize("NFC").toLowerCase();
    assert.ok(!seen.has(key), id + " repeats " + value);
    seen.add(key);
  }
}
function extra(data, id) {
  for (const key of ["question", "correct", "other", "hint", "why"]) present(data?.[key], id + " " + key);
  unique([data.correct,data.other], id);
  assert.notEqual(data.hint, data.why, id);
}

test("English hints can be played from the exact recording text and have distinct practice meanings", () => {
  assert.equal(lessons.length, 10);
  const splitter = new Intl.Segmenter("en", { granularity:"sentence" });
  for (const [g, grade] of lessons.entries()) {
    assert.equal(grade.length, 24);
    const rows = grade.map((_, i) => activity(g, i));
    unique(rows.map(a => a.question), "questions for grade " + g);
    unique(rows.map(a => a.contrast[0]), "listening extensions for grade " + g);
    for (const [i, a] of rows.entries()) {
      const id = "English " + g + "-" + i;
      for (const key of ["speak", "model", "audio"]) present(a[key], id + " " + key);
      assert.equal(a.options.length, 3, id);
      unique(a.options.map(o => o.label), id);
      assert.equal(a.options[0].hint, "", id);
      unique(a.options.slice(1).map(o => o.hint), id + " retry hints");
      assert.ok(a.phrases.length > 0, id);
      for (const pair of a.phrases) {
        assert.equal(pair.length, 2, id);
        const [en, vi] = pair;
        present(en, id + " model phrase");
        present(vi, id + " meaning");
        assert.equal(en, en.trim(), id);
        assert.notEqual(en, vi, id);
      }
      assert.equal(a.phrases.map(([en]) => en).join(" "), a.model, id);
      if (g < 3) for (const option of a.options) present(option.art,id);
      assert.ok(a.audio.includes(a.clue[0]), id + " clue must occur verbatim");
      for (const lines of [
        Array.from(splitter.segment(a.audio), part => part.segment.trim()),
        a.audio.split(/(?<=[.!?])\s+(?=[A-Z“"])/)
      ]) {
        const marked = english.listeningFragments(a.audio, lines, a.clue[0]);
        assert.equal(marked.filter(Boolean).join(" "), a.clue[0], id + " highlight");
        marked.forEach((piece, j) => assert.ok(lines[j].includes(piece), id + " sentence " + j));
      }
      unique([a.clue[0],a.contrast[0]], id + " expressions");
      unique([a.clue[1],a.contrast[1]].map(s => s.replace(/\.$/,"")), id + " meanings");
    }
  }
});

test("paired listening and reply lessons ask different questions without reinterpreting saved choices", () => {
  for (let g = 6; g < lessons.length; g++) {
    for (let i = 1; i < lessons[g].length; i += 2) {
      const first = activity(g, i - 1), reply = activity(g, i);
      const legacy = activity(g, i, { answers:[1] });
      const current = activity(g, i, { answers:[1], replyCheck:true });
      assert.equal(first.audio, reply.audio);
      assert.notEqual(first.question, reply.question);
      assert.notEqual(first.clue[0], reply.clue[0]);
      present(reply.translation, "translation " + g + "-" + i);
      assert.deepEqual(current, reply);
      assert.deepEqual(activity(g,i,{answers:[]}), reply);
      for (const k of ["question","options","clue","contrast"]) assert.deepEqual(legacy[k],first[k]);
      for (const k of ["speak","model","translation"]) assert.equal(legacy[k],reply[k]);
      assert.deepEqual(legacy.phrases,reply.phrases);
    }
  }
});

test("optional English speaking situations have a new prompt, a model and a self-check for each grade", () => {
  assert.ok(source("english/index.html").includes('src="situations.js"'));
  assert.equal(speakingSituations.length, lessons.length);
  for (const [g, items] of speakingSituations.entries()) {
    const id = "speaking situations " + g;
    assert.ok(items.length >= 3, id);
    unique(items.map(item => String(item.lesson)), id);
    for (const field of ["title", "audio", "task", "example", "check"]) {
      unique(items.map(item => item[field]), id + " " + field);
    }
    for (const item of items) {
      assert.ok(Number.isInteger(item.lesson) && lessons[g][item.lesson - 1], id);
      const original = activity(g, item.lesson - 1);
      assert.notEqual(item.audio, original.audio, id);
      assert.notEqual(item.example, original.model, id);
      assert.ok(!item.audio.toLowerCase().includes(item.example.toLowerCase()), id + " example in cue");
    }
  }
});

test("computer science hints match every wrong choice or the number/order interaction", () => {
  for (const [g,c] of grades.entries()) {
    assert.equal(c.lessons.length,35);
    assert.equal(c.activities.length,25);
    unique(c.lessons.map(l => l.title),"CS lesson titles " + g);
    unique(c.lessons.map(l => l.question),"CS predictions " + g);
    unique(c.lessons.slice(0,25).map(l => l.example),"CS examples " + g);
    for (const [i,[prompt,...answers]] of c.activities.entries()) {
      const id = "CS " + g + "/" + (i+1), l = c.lessons[i];
      present(prompt,id);
      assert.doesNotMatch(l.example,/\bGV\b/,id);
      assert.ok(!l.example.includes("undefined"),id);
      if (prompt.startsWith("#")) {
        assert.equal(answers.length,1,id);
        assert.ok(Number.isFinite(Number(answers[0])),id);
        present(l.retryHint,id);
      } else if (prompt.startsWith(">")) {
        assert.ok(answers.length >= 2,id);
        unique(answers,id);
        present(l.retryHint,id);
      } else {
        assert.equal(answers.length,3,id);
        unique(answers,id);
        assert.equal(l.choiceHints.length,answers.length-1,id);
        unique(l.choiceHints,id);
      }
    }
  }
});

test("projects give a starting action, keep the final task independent and separate the six enrichment questions from exams", () => {
  for (const [g,c] of grades.entries()) {
    assert.equal(c.modules.length,6);
    assert.equal(c.guides.length,c.modules.length);
    assert.equal(c.examPairs.length,c.modules.length);
    assert.equal(c.topicPractice.length,c.modules.length);
    unique(c.lessons.slice(25).map(l => l.selfCheck), "CS project self-checks " + g);
    const questions = new Set([
      ...c.activities.map(a => a[0].replace(/^[>#]/,"")),
      ...c.examPairs.flat().map(a => a[1]),
      ...Object.values(c.practicePairs).flat().map(a => a[0]),
    ]);
    unique(c.topicPractice.map(a => a.question),"CS extra questions " + g);
    for (const [i,a] of c.topicPractice.entries()) {
      extra(a,"CS extra " + g + "/" + (i+1));
      assert.ok(!questions.has(a.question),a.question);
    }
    for (let n = 26; n <= 35; n++) {
      const l = c.lessons[n-1], id = g + "/" + n;
      present(l.task,id);
      present(l.criterion,id);
      assert.match(l.selfCheck, g === 0 ? /^Con đã / : /^Em đã /, id);
      assert.notEqual(l.selfCheck, l.criterion, id);
      if (n === 35) {
        assert.match(l.selfCheck, /đã tự /, id);
        assert.equal(l.starter,undefined,id);
        assert.equal(l.example,undefined,id);
      } else if (g > 2) present(l.starter,id);
    }
  }
});

test("the grade 5 project distinguishes missing readings from zero without changing the saved table", () => {
  const rows = [["8h","26,5 °C","25"],["10:00","NA","0"],["12 giờ","30",""],["","","",""]];
  const original = structuredClone(rows);
  const {readings} = context.temperatureReadings(rows);
  assert.deepEqual(Array.from(readings, item => [item.hour,item.a,item.b]), [
    ["08:00",26.5,25], ["10:00",null,0], ["12:00",30,null]
  ]);
  assert.deepEqual(rows,original);
  for (const bad of [["24:00","1"],["12:30","-1"],["13","52"],["9","30"],["14","mưa"]])
    assert.match(context.temperatureReadings([...rows,bad]).error, /Hàng 5/);
  const points = [], segments = [];
  const canvas = { width:640, height:352, getContext: () => ({
    clearRect(){},setLineDash(){},fillText(){},fillRect(){},beginPath(){},stroke(){},fill(){},moveTo(){},
    lineTo(x,y) { segments.push([x,y]); },arc(x,y) { points.push([x,y]); }
  }) };
  context.drawTemperaturePlot(canvas,readings);
  assert.equal(points.length,2);
  assert.equal(segments.length,1, "a missing middle reading must interrupt the line for day A");
  assert.equal(segments[0][1],300,"the measured zero for day B is on the baseline");
  segments.length = 0;
  context.drawTemperaturePlot(canvas,readings,false);
  assert.deepEqual(segments,[],"day A only has two isolated points");
});

test("grade 5 lesson 30 checks the measured values and the missing time before offering a new situation", () => {
  const practice = grades[5].lessons[29].plotPractice;
  extra(practice, "grade 5 rain gauge");
  const hint = rows => context.missingReadingHint(context.temperatureReadings(rows).readings);
  const sample = middle => [["8h", "26"], ["10:00", middle], ["12 giờ", "30"]];
  for (const value of ["", "NA", "n/a"]) assert.equal(hint(sample(value)), "");
  assert.match(hint(sample("0 °C")), /0 °C/);
  assert.match(hint(sample("28")), /10 giờ/);
  assert.match(hint([["8h", "26"], ["12h", "30"]]), /ba hàng/);
  assert.match(hint([["8h", "26"], ["11h", ""], ["12h", "30"]]), /ba hàng/);
  assert.match(hint([["8h", "0"], ["10h", ""], ["12h", "30"]]), /26 °C/);
});

test("runnable examples reflect each module and never prefill the last independent attempt", () => {
  for (let g = 0; g < grades.length; g++) {
    for (let n = 1; n <= 35; n++) {
      if (!codeLabLanguage(g,n)) continue;
      const example = initialProgram(g,n);
      if (n === 35) assert.equal(example,"");
      else present(example, g + "/" + n);
    }
  }
  assert.match(initialProgram(6,12),/if tuoi/);
  assert.match(initialProgram(6,18),/tong \+= gia/);
  assert.match(initialProgram(7,14),/sach\.csv/);
  assert.match(initialProgram(10,14),/JOIN Phong ON Dat\.ma_phong = Phong\.ma/);
});

test("AI assistance covers every existing lesson, project and workshop without changing the saved project slots", () => {
  assert.equal(aiCourse.length,13);
  const entries = new Map();
  for (const [g,group] of aiCourse.entries()) {
    assert.equal(group.lessons.length,4);
    assert.equal(group.project.steps.length,3);
    group.lessons.forEach((item,i) => entries.set(g + "." + (i+1), item));
    entries.set(g + ".5", group.project);
  }
  for (const [slug,item] of Object.entries(aiWorkshops)) {
    entries.set("workshop." + slug,item);
    if (item.file) assert.ok(statSync(file("ai/" + item.file[1])).size > 0);
  }
  assert.deepEqual(Object.keys(aiPractice).sort(),[...entries.keys()].sort());
  for (const field of ["hint","start","check"]) unique(Object.values(aiPractice).map(a=>a[field]),"AI " + field);
  unique(Object.values(aiPractice).map(a=>a.extra.question),"AI extensions");
  for (const [key,item] of entries) {
    const help = aiPractice[key];
    extra(help.extra,key);
    if (item.options) {
      assert.equal(item.options.length,3,key);
      unique(item.options,key);
      present(item.reason,key);
      assert.notEqual(help.hint,item.reason,key);
      assert.notEqual(help.extra.question,item.question,key);
    } else {
      present(item.brief,key);
      unique(item.steps,key);
    }
  }
});

test("the shared optional practice is loaded by each student page and does not update saved work", () => {
  for (const subject of ["ai","computer-science","english"]) {
    const html=source(subject+"/index.html");
    assert.ok(html.includes("../assets/extra-practice.css"),subject);
    assert.ok(html.includes("../assets/extra-practice.js"),subject);
  }
  assert.doesNotMatch(source("assets/extra-practice.js"),/localStorage|sessionStorage|indexedDB|K12Family|fetch\(/);
});
