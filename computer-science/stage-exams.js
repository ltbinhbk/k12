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

  function historyPanel(history, g) {
    if (!history.length) return "";
    // Build detailed reviews on demand; long histories only need one expanded result.
    const rows = history.map((r,i) => `<details class="section-tools" data-attempt="${i}"${i === history.length-1 ? " open" : ""}>
      <summary>Lần ${i+1} · ${r.score}/10 · ${esc(dateLabel(r.finished))}</summary>
      <div>${i === history.length-1 ? review(r,g) : ""}</div></details>`).reverse();
    return `<section class="panel exam-history"><h2>Kết quả từng lần thi</h2>${rows.join("")}</section>`;
  }

  function open(g, u, c) {
    const owner = active, storageKey = key(g,u);
    const { draft, history } = state(g,u);
    main.innerHTML = back(topicUrl(g,u), c.modules[u-1]) +
      `<div class="detail-head"><div class="kicker">${names[g]} · Giai đoạn ${u} · ${esc(people().find(p => p.id === owner)?.name)}</div>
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
      if (navigator.locks) return navigator.locks.request(prefix + storageKey, write);
      write();
    }
    if (!draft) {
      const recent = history.at(-1);
      screen.innerHTML = `<section class="panel"><h2>${recent ? "Lần thi gần nhất: "+recent.score+"/10" : "Sẵn sàng làm bài?"}</h2>
        <p>Hai câu chung của chủ đề và ba câu chọn theo những phần em cần luyện. ${u === 6 ? "Phần ôn tổng hợp lấy từ ba chủ đề trước." : "Khi học lần đầu, em sẽ nhận một bộ câu từ các tiết trong chủ đề."}</p>
        <p>Em có thể sửa lựa chọn trước khi nộp. Bài đang làm tự lưu trên thiết bị này.</p>
        <button type="button" class="primary" id="exam-start">${recent ? "Thi lại" : "Bắt đầu làm bài"}</button></section>` + historyPanel(history,g);
      for (const details of $$("[data-attempt]", screen)) {
        details.ontoggle = () => {
          const body = details.querySelector("div");
          if (details.open && !body.hasChildNodes()) body.innerHTML = review(history[Number(details.dataset.attempt)], g);
        };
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
