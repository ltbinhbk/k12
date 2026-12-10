"use strict";

const QuickPractice = (() => {
  function nextInGrade(g, c) {
    const exams = c.modules.map((_,i) => {
      const suffix = g + "." + (i+1);
      return ["exam." + suffix, read("exam." + active + "." + suffix,null)];
    });
    return PracticeProgress.next(exams,g);
  }
  function reminder(g, c) {
    const next = nextInGrade(g,c);
    if (!next) return "";
    return '<section class="panel practice-reminder"><h2>' + (next.recall ? "Câu ôn hôm nay" : "Tiếp tục luyện lại") +
      '</h2><div data-practice-reminder="' + esc(next.attempt.id) + '" data-stage="' + next.stage + '"></div></section>';
  }
  function bindReminder(g, c) {
    const host = $("[data-practice-reminder]");
    if (!host) return;
    const stage = Number(host.dataset.stage);
    const key = "exam." + active + "." + g + "." + stage;
    const attempt = read(key,null)?.history.find(r => r.id === host.dataset.practiceReminder);
    if (attempt) mount(host,g,stage,c,attempt,key);
  }
  function mount(host, g, stage, c, attempt, key) {
    const pairs = c.practicePairs;
    const missed = attempt.items.filter((item,i) => !attempt.correct[i] && pairs[item.lesson]);
    const target = [...new Set(missed.map(item => item.lesson))].slice(0,2);
    if (!target.length || attempt.practice?.lessons.some(n => !pairs[n])) return;
    const owner = active;
    function edit(action) {
      const write = () => {
        if (!host.isConnected || active !== owner) return;
        const exam = read(key,null), original = exam?.history.find(r => r.id === attempt.id);
        if (!original) return;
        const p = original.practice || {seen: Date.now(), lessons: target, answers: []};
        const changed = action(p);
        if (!original.practice || changed) {
          original.practice = p;
          save(key,exam);
        }
        draw(p);
      };
      return navigator.locks ? navigator.locks.request(prefix + key,write) : write();
    }
    function button(label, action, cls = "secondary") {
      const b = document.createElement("button");
      b.type = "button"; b.className = cls; b.textContent = label; b.onclick = action;
      host.append(b);
      return b;
    }
    function paragraph(text, tag = "p") {
      const el = document.createElement(tag);
      el.textContent = text; host.append(el);
      return el;
    }
    function explain(answer, question) {
      paragraph((answer.correct ? "Đúng rồi! " : "Đáp án: ") + question[1] + ". " + question[4]);
    }
    function draw(p) {
      const moveFocus = host.contains(document.activeElement);
      host.replaceChildren();
      const title = paragraph(host.hasAttribute("data-practice-reminder") ? c.modules[stage-1] : "Luyện lại 3 phút", "h3");
      title.tabIndex = -1;
      if (moveFocus) title.focus({preventScroll:true});
      const missed = p.answers.findIndex(a => !a.correct);
      const recallLesson = p.lessons[Math.max(0,missed)];
      if (!p.started) {
        paragraph("Em thử " + p.lessons.length + " câu mới về " + p.lessons.map(n => c.lessons[n-1].title.toLocaleLowerCase("vi")).join(" và ") + ".");
        button("Bắt đầu luyện", () => edit(state => {
          if (state.started) return false;
          state.started = Date.now(); return true;
        }), "primary");
        return;
      }
      if (p.finished && !PracticeProgress.due(p)) {
        const last = p.answers.length - 1;
        paragraph("Lần luyện đầu em làm đúng " + p.answers.filter(a => a.correct).length + "/" + p.lessons.length + " câu.");
        if (p.recall) {
          paragraph(p.recall.correct ? "Buổi sau em đã tự làm đúng." : "Cùng xem lại câu ôn buổi sau nhé.");
          explain(p.recall,pairs[recallLesson][1]);
          if (!p.recall.correct) host.insertAdjacentHTML("beforeend",link(url(g,recallLesson),"Ôn lại tiết " + recallLesson));
        } else {
          explain(p.answers[last],pairs[p.lessons[last]][0]);
          paragraph("Từ ngày mai, em mở Lớp học để thử một câu mới.");
        }
        showNextReminder();
        return;
      }
      const recall = !!p.finished;
      const index = p.answers.length;
      const n = recall ? recallLesson : p.lessons[index];
      if (!recall && index) {
        explain(p.answers[index-1],pairs[p.lessons[index-1]][0]);
      }
      const q = pairs[n][recall ? 1 : 0];
      paragraph((recall ? "Câu ôn buổi sau" : "Câu " + (index+1) + "/" + p.lessons.length) + " · " + c.lessons[n-1].title,"strong");
      paragraph(q[0]);
      const order = shuffle(3,(p.started % 2147483647) + n + Number(recall));
      if ("speechSynthesis" in window) button("Nghe đề", () => readQuestion([q[0],...order.map(j => q[j+1])].join(". ")), "quiet");
      for (const j of order) button(q[j+1], () => edit(state => {
        const answer = {correct: j === 0, at: Date.now(), choice: j};
        if (recall) {
          if (!PracticeProgress.due(state)) return false;
          state.recall = answer;
        } else {
          if (state.finished || state.answers.length !== index) return false;
          state.answers.push(answer);
          if (state.answers.length === state.lessons.length) state.finished = answer.at;
        }
        return true;
      }), "option");
    }
    function showNextReminder() {
      if (host.hasAttribute("data-practice-reminder") && nextInGrade(g,c))
        button("Mở lượt luyện tiếp theo", () => render());
    }
    if (attempt.practice) draw(attempt.practice);
    else void edit(() => false);
  }
  return {mount, reminder, bindReminder};
})();
