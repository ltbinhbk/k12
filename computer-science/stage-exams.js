"use strict";

const StageExams = (() => {
  const examUrl = (g, u) => `#lop/${g}/kiem-tra/${u}`;
  const key = (g, u) => `exam.${active}.${g}.${u}`;
  const state = (g, u) => read(key(g, u), { draft: null, history: [] });
  const random = () => crypto.getRandomValues(new Uint32Array(1))[0];
  const mixed = items => shuffle(items.length, random()).map(i => items[i]);
  const dateLabel = t => new Date(t).toLocaleString("vi-VN", { dateStyle: "short", timeStyle: "short" });

  function status({ draft, history }) {
    const parts = [];
    if (draft) parts.push(`Đang làm · đã trả lời ${answeredCount(draft)}/5 câu`);
    if (history.length) parts.push(`Lần gần nhất: ${history.at(-1).score}/10 · ${history.length} lần thi`);
    return parts.length ? parts.join(" · ") : "5 câu · thang điểm 10";
  }

  function topicCard(g, u) {
    return `<section class="panel exam-entry"><h2>Kiểm tra cuối giai đoạn ${u}</h2>
      <p>${esc(status(state(g, u)))}</p>${link(examUrl(g, u), "Mở bài kiểm tra", "primary")}</section>`;
  }

  function notebook(g, c) {
    const rows = c.modules.map((name, i) => {
      const u = i + 1, exam = state(g, u);
      if (!exam.draft && !exam.history.length) return "";
      const scores = exam.history.map((r, index) =>
        `<li>Lần ${index + 1} · ${r.score}/10 · ${esc(dateLabel(r.finished))}</li>`
      ).reverse();
      return `<li><a href="${examUrl(g,u)}">${esc(name)}</a> · ${esc(status(exam))}
        ${scores.length ? `<details class="section-tools"><summary>Lịch sử điểm</summary><ul>${scores.join("")}</ul></details>` : ""}</li>`;
    }).join("");
    if (!rows) return "";
    return `<section class="panel exam-entry"><h2>Bài kiểm tra của em</h2><ul>${rows}</ul></section>`;
  }

  function makeItem(c, lesson, [raw, ...values]) {
    const kind = raw.startsWith(">") ? "order" : raw.startsWith("#") ? "number" : "choice";
    const choices = kind === "number" ? [] : mixed(values);
    if (kind === "order" && choices.every((v, i) => v === values[i])) choices.push(choices.shift());
    return {
      lesson, skill: c.lessons[lesson - 1].title,
      prompt: kind === "choice" ? raw : raw.slice(1),
      kind, choices, solution: kind === "order" ? values : values[0],
    };
  }

  function makeDraft(g, u, c) {
    // Keep the two anchor questions and the points per item identical for every learner.
    const anchors = c.examPairs[u - 1].map(([n, ...data]) => makeItem(c, n, data));
    const units = u === 6 ? [1, 2, 3, 4, 5] : [u];
    const lastByLesson = new Map();
    const histories = units.flatMap(unit => state(g, unit).history);
    if (u === 6) histories.push(...state(g, 6).history);
    for (const attempt of histories.sort((a, b) => a.finished - b.finished)) {
      const outcomes = new Map();
      attempt.items.forEach((item, i) => {
        outcomes.set(item.lesson, outcomes.get(item.lesson) !== false && attempt.correct[i]);
      });
      for (const [lesson, ok] of outcomes) lastByLesson.set(lesson, ok);
    }
    const candidates = units.flatMap(unit => {
      const [first, last] = bounds(unit);
      return Array.from({ length: last - first + 1 }, (_, i) => first + i);
    });
    function priority(n) {
      const outcome = lastByLesson.get(n);
      if (outcome === false) return 4;
      if (outcome === true) return 0;
      const work = record(g, n);
      if (work.checkedCorrect === false || (work.attempts || 0) > 1) return 3;
      return work.done ? 1 : 2;
    }
    // Shuffle ties. The final assessment samples distinct earlier topics.
    const ranked = mixed(candidates).sort((a, b) => priority(b) - priority(a));
    const selected = [];
    for (const n of ranked) {
      if (u === 6 && selected.some(other => unitOf(other) === unitOf(n))) continue;
      selected.push(n);
      if (selected.length === 3) break;
    }
    const items = mixed([...anchors, ...selected.map(n => makeItem(c, n, c.activities[n - 1]))]);
    return { id: `${Date.now()}-${random()}`, started: Date.now(), items, answers: items.map(() => null) };
  }

  function complete(item, value) {
    if (item.kind === "order") return Array.isArray(value) && value.length === item.choices.length;
    if (item.kind === "number") return typeof value === "string" && value.trim() !== "" && Number.isFinite(Number(value));
    return Number.isInteger(value) && value >= 0 && value < item.choices.length;
  }
  const answeredCount = attempt => attempt.items.filter((item, i) => complete(item, attempt.answers[i])).length;

  function given(item, answer) {
    if (item.kind === "choice") return item.choices[answer];
    if (item.kind === "order") return answer.map(i => item.choices[i]);
    return answer;
  }
  const printable = val => Array.isArray(val) ? val.join(" → ") : String(val);
  function grade(draft) {
    const correct = draft.items.map((item, i) => {
      const value = given(item, draft.answers[i]);
      if (item.kind === "order") return item.solution.every((word, j) => value[j] === word);
      if (item.kind === "number") return Number(value) === Number(item.solution);
      return value === item.solution;
    });
    return { ...draft, correct, score: 2 * correct.filter(Boolean).length, finished: Date.now() };
  }

  function itemInput(item, value, i, young) {
    const hear = young && "speechSynthesis" in window ? '<button type="button" class="quiet exam-hear">Nghe đề</button>' : "";
    let input;
    if (item.kind === "number") {
      input = `<label class="field">Kết quả của em<input class="exam-number" type="number" step="any" value="${esc(value ?? "")}"></label>`;
    } else if (item.kind === "order") {
      input = `<p class="small">Chạm các thẻ theo thứ tự. Em có thể bỏ thẻ cuối để sửa.</p>
        <p class="sequence exam-sequence" aria-live="polite"></p><div class="options">
        ${item.choices.map((s, j) => `<button class="option" type="button" data-tile="${j}">${esc(s)}</button>`).join("")}
        </div><button class="secondary exam-undo" type="button">Bỏ thẻ cuối</button>`;
    } else {
      input = item.choices.map((s,j) => `<label class="exam-choice"><input type="radio" name="q${i}" value="${j}" ${value === j ? "checked" : ""}><span>${esc(s)}</span></label>`).join("");
    }
    return `<fieldset class="panel exam-item" data-item="${i}" aria-describedby="exam-prompt-${i}"><legend>Câu ${i+1}</legend>
      <p class="prompt" id="exam-prompt-${i}">${esc(item.prompt)}</p>${hear}${input}</fieldset>`;
  }

  function review(result, g) {
    const strengths = new Set(), revisit = new Map();
    result.items.forEach((item, i) => {
      if (result.correct[i]) strengths.add(item.skill);
      else revisit.set(item.lesson, item.skill);
    });
    // A skill can appear in both anchor and personalized questions.
    for (const skill of revisit.values()) strengths.delete(skill);
    const rows = result.items.map((item, i) => {
      const right = result.correct[i];
      return `<li><strong>${right ? "Đúng" : "Cần ôn"} · ${right ? 2 : 0}/2</strong>
        <p>${esc(item.prompt)}</p><p>Em trả lời: ${esc(printable(given(item,result.answers[i])))}</p>
        ${right ? "" : `<p>Đáp án: ${esc(printable(item.solution))}</p>`}</li>`;
    }).join("");
    return `<p>${strengths.size ? "Em làm đúng ở phần: " + esc([...strengths].join("; ")) + "." : "Hãy xem lại từng câu và thử lại khi em sẵn sàng."}</p>
      ${revisit.size ? `<p><b>Tiết nên ôn</b></p><ul>${[...revisit].map(([n, skill]) => `<li>${link(url(g,n), "Tiết "+n+" · "+skill, "exam-lesson")}</li>`).join("")}</ul>` : "<p>Em đã trả lời đúng cả năm câu trong đề này.</p>"}
      <details class="section-tools"><summary>Xem đáp án và điểm từng câu</summary><ol class="exam-review">${rows}</ol></details>`;
  }

  function courseStages(g, c, final) {
    return c.modules.map((topic, index) => {
      const stage = index + 1;
      // Keep an archived final report tied to the evidence available when it was submitted.
      const attempt = stage === 6 ? final :
        state(g, stage).history.slice().reverse().find(r => r.finished <= final.finished);
      const skills = new Map();
      attempt?.items.forEach((item, i) => {
        const skill = skills.get(item.lesson) || { lesson: item.lesson, skill: item.skill, correct: 0, total: 0 };
        skill.total++;
        if (attempt.correct[i]) skill.correct++;
        skills.set(item.lesson, skill);
      });
      return { stage, topic, scoreOutOf10: attempt?.score ?? null, skills: [...skills.values()] };
    });
  }

  function examEvidence(g, u, c, attempt, stages) {
    return {
      subject: "computer-science", grade: g, scope: stages ? "course" : "stage",
      stage: u, topic: c.modules[u - 1], scoreOutOf10: attempt.score,
      questions: attempt.items.map((item, i) => ({
        lesson: item.lesson, skill: item.skill, question: item.prompt,
        submitted: given(item, attempt.answers[i]), expected: item.solution, correct: attempt.correct[i],
      })),
      ...(stages && { stages }),
    };
  }

  const feedbackJobs = new Map();
  const withLock = (name, work) => navigator.locks ? navigator.locks.request(name, work) : work();

  // A waiting tab can acquire the Web Lock before its copy of localStorage receives
  // the previous tab's write. Give that storage event time to arrive before taking over.
  function waitForSavedFeedback(storageKey, id) {
    const key = prefix + storageKey;
    return new Promise(resolve => {
      function done() {
        clearTimeout(timer);
        window.removeEventListener("storage", check);
        resolve();
      }
      function check(event) {
        if (event && event.key !== key && event.key !== null) return;
        const attempt = read(storageKey, null)?.history.find(r => r.id === id);
        if (!attempt || attempt.aiFeedback) done();
      }
      const timer = setTimeout(done, 500);
      window.addEventListener("storage", check);
      check();
    });
  }

  function getFeedback(storageKey, id, evidence, onRetry) {
    const jobKey = `${prefix}${storageKey}.feedback.${id}`;
    if (feedbackJobs.has(jobKey)) return feedbackJobs.get(jobKey);
    const run = async () => {
      const attempt = read(storageKey, null)?.history.find(r => r.id === id);
      if (!attempt) return null;
      if (attempt.aiFeedback) return attempt.aiFeedback;
      const report = await K12Assessment.examFeedback(evidence, onRetry);
      // A retake may already be in progress, or this profile may have been reset.
      // Only update the original submitted attempt in the latest saved state.
      return withLock(prefix + storageKey, () => {
        const current = read(storageKey, null);
        const original = current?.history.find(r => r.id === id);
        if (!original) return null;
        if (!original.aiFeedback) {
          original.aiFeedback = report;
          save(storageKey, current);
        }
        return original.aiFeedback;
      });
    };
    async function requestOnce() {
      if (!navigator.locks) return run();
      return navigator.locks.request(jobKey, { ifAvailable: true }, lock => {
        if (lock) return run();
        return withLock(jobKey, async () => {
          await waitForSavedFeedback(storageKey, id);
          return run();
        });
      });
    }
    const job = requestOnce().finally(() => feedbackJobs.delete(jobKey));
    feedbackJobs.set(jobKey, job);
    return job;
  }

  function mountFeedback(host, g, u, c, attempt, storageKey) {
    const stages = u === 6 ? courseStages(g, c, attempt) : null;
    host.innerHTML = `<h3>${stages ? "Tổng kết cuối khóa bằng AI" : "Nhận xét của AI"}</h3>
      <div class="exam-ai-status" role="status" aria-live="polite"></div>
      <button class="quiet" type="button" hidden>Thử nhận xét lại</button>`;
    const status = $(".exam-ai-status", host), retry = $("button", host);
    if (stages) {
      const missing = stages.filter(s => s.scoreOutOf10 === null);
      const coverage = document.createElement("p");
      coverage.className = "small";
      coverage.textContent = `Tại lần nộp này, em đã có điểm ở ${stages.length - missing.length}/${stages.length} giai đoạn.` +
        (missing.length ? " Chưa có kết quả: " + missing.map(s => s.topic).join(", ") + "." : "");
      status.before(coverage);
    }
    function display(report) {
      status.innerHTML = `<p>${esc(report.feedback)}</p><p><strong>Em thử tiếp</strong> · ${esc(report.nextStep)}</p>
        ${link(url(g, report.lesson), "Mở tiết " + report.lesson + " · " + c.lessons[report.lesson-1].title, "exam-lesson")}`;
    }
    async function load() {
      retry.hidden = true;
      status.textContent = stages ? "AI đang tổng hợp kết quả các giai đoạn…" : "AI đang nhận xét bài làm của em…";
      const slow = setTimeout(() => {
        if (host.isConnected) status.textContent = "Điểm đã được ghi nhận. AI vẫn đang xử lý nhận xét. Em có thể tiếp tục học.";
      }, 12000);
      try {
        const report = await getFeedback(storageKey, attempt.id, examEvidence(g, u, c, attempt, stages), () => {
          clearTimeout(slow);
          if (host.isConnected) status.textContent = "Điểm đã được ghi nhận. Hệ thống đang tự yêu cầu nhận xét lần thứ hai…";
        });
        if (host.isConnected && report) display(report);
      } catch (err) {
        if (!host.isConnected) return;
        status.textContent = "Điểm bài thi đã được ghi nhận. " + err.message;
        retry.hidden = false;
      } finally {
        clearTimeout(slow);
      }
    }
    retry.onclick = load;
    if (attempt.aiFeedback) display(attempt.aiFeedback);
    else void load();
  }

  function historyPanel(history) {
    if (!history.length) return "";
    // Build detailed reviews on demand; long histories only need one expanded result.
    const rows = history.map((r,i) => `<details class="section-tools" data-attempt="${i}"${i === history.length-1 ? " open" : ""}>
      <summary>Lần ${i+1} · ${r.score}/10 · ${esc(dateLabel(r.finished))}</summary>
      <div class="attempt-review"></div></details>`).reverse();
    return `<section class="panel exam-history"><h2>Kết quả từng lần thi</h2>${rows.join("")}</section>`;
  }

  function open(g, u, c) {
    const owner = active, storageKey = key(g,u);
    const { draft, history } = state(g,u);
    main.innerHTML = back(topicUrl(g,u), c.modules[u-1]) +
      `<div class="detail-head"><div class="kicker">${names[g]} · Giai đoạn ${u} · ${esc(learner(owner)?.name)}</div>
      <h1>Kiểm tra cuối giai đoạn</h1><p class="sub">${esc(c.modules[u-1])} · 5 câu · 2 điểm mỗi câu</p></div>`;
    // Re-read the latest draft inside the lock: duplicate submissions and stale tabs
    // must never append a second result or bring back a reset attempt.
    const route = location.hash;
    const screen = document.createElement("div");
    screen.className = "exam-screen stack";
    screen.dataset.examKey = storageKey;
    main.append(screen);
    const onPage = () => active === owner && location.hash === route && screen.isConnected;
    function update(change, allowPendingAnswer = false) {
      const write = () => {
        if (!allowPendingAnswer && !onPage()) return;
        const current = read(storageKey, { draft: null, history: [] });
        if (current.draft?.id !== draft?.id || current.history.length !== history.length) {
          if (onPage()) open(g,u,c);
          return;
        }
        change(current);
      };
      return withLock(prefix + storageKey, write);
    }
    if (!draft) {
      const recent = history.at(-1);
      screen.innerHTML = recent ? `<section class="panel"><h2>Lần thi gần nhất: ${recent.score}/10</h2>
        <button type="button" class="secondary" id="exam-start">Thi lại</button></section>` + historyPanel(history) :
        `<section class="panel"><h2>Sẵn sàng làm bài?</h2>
        <p>Hai câu chung của chủ đề và ba câu chọn theo những phần em cần luyện. ${u === 6 ? "Phần ôn tổng hợp lấy từ ba chủ đề trước." : "Khi học lần đầu, em sẽ nhận một bộ câu từ các tiết trong chủ đề."}</p>
        <p>Em có thể sửa lựa chọn trước khi nộp. Bài đang làm tự lưu trên thiết bị này.</p>
        <button type="button" class="primary" id="exam-start">Bắt đầu làm bài</button></section>`;
      for (const details of $$("[data-attempt]", screen)) {
        const showAttempt = () => {
          const body = $(".attempt-review", details);
          if (!details.open || !details.isConnected || body.hasChildNodes()) return;
          const result = history[Number(details.dataset.attempt)];
          body.innerHTML = '<section class="exam-ai"></section>' + review(result, g);
          mountFeedback($(".exam-ai", body), g, u, c, result, storageKey);
          if (result.correct.includes(false)) {
            const practice = document.createElement("section");
            practice.className = "quick-practice";
            $(".exam-ai", body).after(practice);
            QuickPractice.mount(practice,g,u,c,result,storageKey);
          }
        };
        details.ontoggle = showAttempt;
        showAttempt();
      }
      $("#exam-start",screen).onclick = () => update(current => {
        current.draft = makeDraft(g,u,c);
        save(storageKey,current);
        open(g,u,c);
        main.focus();
      });
      return;
    }
    screen.innerHTML = `<form class="exam-form stack" novalidate>${draft.items.map((item,i) =>
      itemInput(item,draft.answers[i],i,g<=2)).join("")}
      <div class="panel"><p id="exam-count"></p><p id="exam-error" class="feedback wrong" role="status"></p>
      <p class="small exam-ai-notice">Khi em nộp bài, hệ thống tự gửi câu hỏi, câu trả lời, đáp án và điểm tới AI để nhận xét.${u === 6 ? " AI cũng nhận tóm tắt kết quả các giai đoạn đã thi trong khóa này." : ""} Tên hồ sơ được giữ trên thiết bị.</p>
      <button class="primary" type="submit">Nộp bài và xem điểm</button></div></form>`;
    const form = $(".exam-form",screen);
    function count(current) {
      $("#exam-count",form).textContent = `Đã trả lời ${answeredCount(current)}/5 câu.`;
    }
    count(draft);
    $$(".exam-item",form).forEach((box,i) => {
      const item = draft.items[i];
      function answer(edit, afterSave) {
        update(current => {
          const d = current.draft;
          d.answers[i] = edit(d.answers[i]);
          save(storageKey,current);
          if (!onPage()) return;
          count(d);
          $("#exam-error",form).textContent = "";
          if (afterSave) afterSave(d.answers[i]);
        }, true);
      }
      const hear = $(".exam-hear",box);
      if (hear) hear.onclick = () => readQuestion([item.prompt,...item.choices].join(". "));
      if (item.kind === "order") {
        const tiles = $$("[data-tile]",box), undo = $(".exam-undo",box);
        function showOrder(picked) {
          $(".exam-sequence",box).textContent = picked.length ? printable(given(item,picked)) : "Chưa xếp thẻ";
          tiles.forEach((b,j) => { b.disabled = picked.includes(j); });
          undo.disabled = !picked.length;
        }
        showOrder(draft.answers[i] || []);
        tiles.forEach((b,j) => {
          b.onclick = () => answer(picked => [...new Set([...(picked || []),j])], updated => {
            showOrder(updated);
            (tiles.find(tile => !tile.disabled) || undo).focus();
          });
        });
        undo.onclick = () => answer(picked => (picked || []).slice(0,-1), updated => {
          showOrder(updated);
          tiles.find(tile => !tile.disabled)?.focus();
        });
      } else {
        box.oninput = e => {
          const value = e.target.value;
          answer(() => item.kind === "number" ? value : Number(value));
        };
      }
    });
    form.onsubmit = e => {
      e.preventDefault();
      update(current => {
        const d = current.draft;
        const missing = d.items.findIndex((item,i) => !complete(item,d.answers[i]));
        if (missing >= 0) {
          $("#exam-error",form).textContent = `Em hãy hoàn thành câu ${missing+1} trước khi nộp.`;
          const box = form.querySelector(`[data-item="${missing}"]`);
          box.querySelector("input, [data-tile]:not(:disabled)")?.focus();
          return;
        }
        current.history.push(grade(d));
        current.draft = null;
        save(storageKey,current);
        open(g,u,c);
        main.focus();
        window.scrollTo(0,0);
      });
    };
  }
  return { url: examUrl, open, topicCard, notebook };
})();
