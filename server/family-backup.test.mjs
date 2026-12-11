import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const context = vm.createContext({ Blob, atob });
for (const file of ["english/curriculum.js", "ai/workshops.js", "assets/family.js", "assets/home/backup.js"]) {
  vm.runInContext(readFileSync(new URL("../" + file, import.meta.url), "utf8"), context);
}
const backup = vm.runInContext("FamilyBackup",context);
const saved = () => ({
  format:"vnest-k12", version:1, name:"An", avatar:"🐻",
  english:{
    grade:1,cursor:[1,0],
    history:{"1-0":[{id:"take",time:123,attempts:1,saved:true}],"0-2":[{legacy:true}]},
    drafts:{"1-0":{id:"open",phase:"pick",order:[2,1,0],answers:[1]}}
  },
  audio:[{key:"1-0/take",data:"data:audio/webm;codecs=opus;base64,AQID"}],
  science:{
    "prefs":{grade:1,recent:{"1":2}},
    "lesson.1.2":{done:true,note:"Bài làm",studyDays:[123]},
    "exam.1.1":{draft:null,history:[{
      id:"exam-a",started:100,finished:120,score:0,answers:[1,1,1,1,1],correct:Array(5).fill(false),
      items:Array.from({length:5},(_,i)=>({lesson:i+1,skill:"Kỹ năng",kind:"choice",prompt:"Câu hỏi",solution:"A",choices:["A","B"]})),
      practice:{seen:125,started:130,finished:140,lessons:[1],answers:[{choice:0,correct:true,at:140}],recall:{choice:2,correct:false,at:100000000}}
    }]}
  }
});

test("backup preserves completed, in-progress and legacy work, pilot evidence and recording bytes",async () => {
  const input = saved(), {data,audio} = backup.parse(JSON.stringify(input));
  assert.deepEqual(JSON.parse(JSON.stringify(data)),input);
  assert.deepEqual([...new Uint8Array(await audio[0][1].arrayBuffer())],[1,2,3]);
  assert.match(backup.counts(data),/2 bài Tiếng Anh · 1 tiết máy tính · 1 lượt thi · 1 bản thu/);
});

test("a recording-free export and a partly answered order question can be restored",() => {
  const input = saved(), exam = input.science["exam.1.1"];
  input.english.history["1-0"][0].saved=false;
  input.audio=[];
  const item = {lesson:5,skill:"Mở lại",prompt:"Xếp thẻ",kind:"order",solution:["Mở","Chọn"],choices:["Chọn","Mở"]};
  exam.draft = {id:"draft",started:150,items:Array(5).fill(item),answers:[[1],null,null,null,null]};
  assert.doesNotThrow(()=>backup.parse(JSON.stringify(input)));
});

test("unfinished English AI answers survive backup and have the same limit as the editor", () => {
  const input = saved(), draft = input.english.drafts["1-0"];
  draft.aiAnswer = "I chose the park.";
  assert.equal(backup.parse(JSON.stringify(input)).data.english.drafts["1-0"].aiAnswer, draft.aiAnswer);
  for (const invalid of [false, "x".repeat(4001)]) {
    draft.aiAnswer = invalid;
    assert.throws(() => backup.parse(JSON.stringify(input)), /định dạng/);
  }
});

test("AI lessons and project drafts round-trip without accepting other profiles or invalid completion",() => {
  const input = saved();
  input.ai = {"0.1":{opened:123,passed:true,done:124},"12.5":{opened:130,checks:3,practiceNote:"Phiếu thử của em"}};
  const {data} = backup.parse(JSON.stringify(input));
  assert.deepEqual(JSON.parse(JSON.stringify(data.ai)),input.ai);
  assert.match(backup.counts(data),/1 bài AI đã hoàn thành/);
  for (const [key,record] of [["other.0.1",{opened:0}],["13.1",{opened:1}],["0.1",{opened:2,done:3}],
      ["12.5",{opened:4,checks:1,done:5}],["0.5",{opened:1,checks:8}],["7.1",{opened:1,practiceNote:42}]]) {
    assert.throws(()=>backup.parse(JSON.stringify({...input,ai:{[key]:record}})),/định dạng/);
  }
});

test("workshop progress round-trips beside grade lessons and rejects unknown or incomplete records", () => {
  const input = saved();
  input.ai = {"workshop.chatgpt":{opened:1,passed:true,done:2},"workshop.teachable-machine":{opened:3},"12.5":{opened:4,checks:3}};
  assert.deepEqual(JSON.parse(JSON.stringify(backup.parse(JSON.stringify(input)).data.ai)),input.ai);
  for (const [key,record] of [["workshop.unknown",{opened:1}],["workshop.constructor",{opened:1}],
      ["workshop.chatgpt",{opened:1,done:3}],["workshop.gemini",{opened:1,checks:7}]]) {
    assert.throws(()=>backup.parse(JSON.stringify({...input,ai:{[key]:record}})),/định dạng/);
  }
});

test("book exchange workshops restore partial drafts and reject unexpected fields", () => {
  const input = saved();
  input.ai = {
    "workshop.thiet-ke-giao-dien":{opened:1,draft:{details:"Xem sách"}},
    "workshop.viet-bao-truong":{opened:2,passed:true,done:3,draft:{headline:"Tin thư viện",body:"Bài của em"}},
    "workshop.lam-infographic":{opened:4,draft:{ticket:"Đổi sách lấy phiếu"}}
  };
  assert.deepEqual(JSON.parse(JSON.stringify(backup.parse(JSON.stringify(input)).data.ai)),input.ai);
  for (const [key,draft] of [["workshop.chatgpt",{}],["workshop.lam-infographic",{body:"Tin"}],
      ["workshop.viet-bao-truong",{headline:"a".repeat(121)}],["workshop.thiet-ke-giao-dien",{details:7}]]) {
    assert.throws(()=>backup.parse(JSON.stringify({...input,ai:{[key]:{opened:1,draft}}})),/định dạng/);
  }
});

test("final exams can restore practice on a missed project lesson and an earlier stage", () => {
  const input = saved(), exam = input.science["exam.1.1"];
  delete input.science["exam.1.1"];
  input.science["exam.12.6"] = exam;
  const a = exam.history[0];
  a.items[0].lesson=33;
  a.items[1].lesson=14;
  a.practice.lessons=[33,14];
  a.practice.answers.push({choice:1,correct:false,at:140});
  assert.doesNotThrow(()=>backup.parse(JSON.stringify(input)));
  a.correct[1]=true;
  a.score=2;
  assert.throws(()=>backup.parse(JSON.stringify(input)),/định dạng/);
});

test("invalid data cannot target another profile, omit a claimed recording or corrupt a lesson",() => {
  for (const change of [
    p=>{p.version=2;},
    p=>{p.science["lesson.another.1.2"]={};},
    p=>{p.science["lesson.1.2"].experiment={rows:[["ok",{}]]};},
    p=>{p.english.cursor=[5,99];},
    p=>{p.english.drafts["1-0"].order=[0,1,1];},
    p=>{p.audio=[];},
    p=>{p.audio[0].key="1-0/other";},
    p=>{p.audio[0].data="data:text/html;base64,AQID";},
    p=>{p.science["exam.1.1"].history[0].aiFeedback={feedback:"ok",nextStep:"try",lesson:98};},
    p=>{p.science["exam.1.1"].history[0].practice.lessons=[1,9];}
  ]) {
    const input=saved();change(input);
    assert.throws(()=>backup.parse(JSON.stringify(input)),/định dạng/);
  }
});

