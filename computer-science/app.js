"use strict";

window.courses = Object.create(null);
const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [
  ...parent.querySelectorAll(selector),
];
const esc = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const main = $("#main");
const dialog = $("#profiles");
const prefix = "k12.pixel-lab.v1.";
const memory = new Map();
const loads = new Map();
const names = [
  "Mẫu giáo",
  ...Array.from({ length: 12 }, (_, i) => "Lớp " + (i + 1)),
];
const invites = [
  "Dẫn robot qua từng ô vuông và tìm đường đến chỗ bạn gấu.",
  "Chọn nhân vật, ghép lệnh và kể một câu chuyện theo cách của em.",
  "Ghép nhịp, lặp động tác và dựng điệu nhảy cho nhân vật của em.",
  "Dùng câu hỏi và điều kiện để giúp máy phân loại đồ vật.",
  "Làm trò chơi tính điểm rồi thử xem máy học được gì từ những bức hình.",
  "Theo chân một số đo từ cảm biến đến bảng dữ liệu và biểu đồ.",
  "Viết lệnh Python, tính tiền vé và kiểm tra những trường hợp sát ngưỡng.",
  "Dùng hàm và tệp dữ liệu để xây dựng sổ mượn sách của lớp.",
  "Thiết kế luồng đăng ký câu lạc bộ và phân quyền theo từng người dùng.",
  "Phân loại góp ý, so sánh dự đoán và đo những trường hợp mô hình còn nhầm.",
  "Thiết kế lịch đặt phòng, tra cứu bằng SQL và xử lý các lượt đặt trùng.",
  "Xây trợ lý tra nội quy biết dẫn nguồn và nhận ra lúc thiếu căn cứ.",
  "Chọn một nhu cầu trong trường, xây bản thử và bàn giao cho người dùng.",
];
function read(key, fallback) {
  if (memory.has(key)) return memory.get(key);
  try {
    const raw = localStorage.getItem(prefix + key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    $("#storage-error").hidden = false;
    return fallback;
  }
}
function save(key, value) {
  try {
    localStorage.setItem(prefix + key, JSON.stringify(value));
    memory.delete(key);
  } catch {
    memory.set(key, value);
    $("#storage-error").hidden = false;
  }
}
function people() {
  return read("people", [{ id: "first", name: "Bạn học" }]);
}
const learner = id => K12Family.display("science",people().find(p => p.id === id));
let active = K12Family.enterSubject("science") || read("active", "first");
if (!people().some((p) => p.id === active)) active = people()[0].id;
const prefsKey = () => "prefs." + active;
const prefs = () => read(prefsKey(), { grade: 1, recent: {} });
const gradeDefault = () =>
  Number.isInteger(prefs().grade) && names[prefs().grade] ? prefs().grade : 1;
const lessonKey = (g, n) => "lesson." + active + "." + g + "." + n;
const record = (g, n) => read(lessonKey(g, n), {});
function patch(g, n, changes) {
  const key = lessonKey(g, n);
  const previous = record(g, n), now = Date.now();
  const days = (previous.studyDays || []).filter(day => day >= now - 8 * 86400000);
  if (new Date(days.at(-1)).toDateString() !== new Date(now).toDateString()) days.push(now);
  save(key, { ...previous, ...changes, studyDays: days, updated: now,
    ...((changes.checkedCorrect === true || (changes.done === true && changes.checkedCorrect === undefined)) && {achieved: now}) });
  if (changes.done !== undefined && changes.done !== previous.done) refreshOutline?.();
}
function remember(g, n) {
  const p = prefs(),
    recent = { ...p.recent };
  if (n) recent[g] = n;
  if (p.grade !== g || (n && p.recent?.[g] !== n))
    save(prefsKey(), { grade: g, recent });
}
function loadGrade(g) {
  if (window.courses[g]?.activities) return Promise.resolve(window.courses[g]);
  if (!loads.has(g))
    loads.set(
      g,
      new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.src = "data/grade-" + g + ".js";
        s.onload = () =>
          window.courses[g]?.activities
            ? resolve(window.courses[g])
            : reject(Error("data"));
        s.onerror = () => reject(Error("network"));
        document.head.append(s);
      }).catch((error) => {
        loads.delete(g);
        throw error;
      }),
    );
  return loads.get(g);
}
const pad = (n) => String(n).padStart(2, "0");
const url = (g, n) => "#lop/" + g + (n ? "/tiet/" + n : "");
const topicUrl = (g, u) => "#lop/" + g + "/chu-de/" + u;
const unitOf = (n) => Math.min(6, Math.ceil(n / 5));
const bounds = (u) => [(u - 1) * 5 + 1, u === 6 ? 35 : u * 5];
const back = (href, label) =>
  '<a class="back" href="' + href + '">← ' + esc(label) + "</a>";
const link = (href, label, cls = "secondary") =>
  '<a class="' + cls + '" href="' + href + '">' + esc(label) + "</a>";
const options = (items, selected) =>
  items
    .map(
      (s, i) =>
        '<option value="' +
        i +
        '"' +
        (i === selected ? " selected" : "") +
        ">" +
        esc(s) +
        "</option>",
    )
    .join("");
function gradeControl(g) {
  return (
    '<label class="grade"><span>Khối lớp</span><select id="grade" aria-label="Chọn khối lớp">' +
    options(names, g) +
    "</select></label>"
  );
}
function gradeEvents(book = false) {
  $("#grade").onchange = (e) => {
    location.hash = book ? "#so-tay/" + e.target.value : url(+e.target.value);
  };
}
function progress(g, a = 1, b = 35) {
  let done = 0,
    started = false;
  for (let n = a; n <= b; n++) {
    const r = record(g, n);
    if (r.done) done++;
    if (Object.keys(r).length) started = true;
  }
  return { done, started };
}
function dashboard(g, c) {
  const total = progress(g).done;
  const recent = prefs().recent?.[g];
  let next = recent || 1;
  if (record(g, next).done && total < 35) {
    for (let i = 0; i < 35; i++) {
      const candidate = ((next + i) % 35) + 1;
      if (!record(g, candidate).done) {
        next = candidate;
        break;
      }
    }
  }
  main.innerHTML =
    '<div class="titlebar"><h1>Lớp học của em</h1>' +
    gradeControl(g) +
    "</div>" +
    '<section class="hero"><div class="hero-info"><div class="kicker">Khoa học máy tính &amp; AI · ' +
    names[g] +
    "</div><h2>" +
    esc(c.title) +
    "</h2><p>" +
    invites[g] +
    '</p><div class="hero-actions">' +
    '<a class="primary" href="' +
    url(g, next) +
    '">' +
    (total === 35
      ? "Ôn lại tiết "
      : recent
        ? "Tiếp tục tiết "
        : "Bắt đầu tiết ") +
    next +
    ' <b aria-hidden="true">→</b></a>' +
    '<div class="mini-progress">' +
    total +
    ' / 35 tiết hoàn thành<span class="track"><i style="width:' +
    (total / 35) * 100 +
    '%"></i></span></div></div></div>' +
    '<div class="hero-art"><img src="art/desktop.png" alt="" width="738" height="444"></div></section>' +
    QuickPractice.reminder(g,c) +
    '<div class="sectionhead"><h2>Chủ đề học tập</h2><label class="filter"><span>Hiển thị</span><select id="filter" aria-label="Lọc chủ đề"><option>Tất cả chủ đề</option><option>Đang học</option><option>Hoàn thành</option></select></label></div><div class="topics" id="topics"></div>';
  const show = () => {
    const f = $("#filter").selectedIndex;
    $("#topics").innerHTML =
      c.modules
        .map((m, i) => {
          const [a, b] = bounds(i + 1),
            p = progress(g, a, b),
            count = b - a + 1;
          if (
            (f === 1 && (!p.started || p.done === count)) ||
            (f === 2 && p.done !== count)
          )
            return "";
          return (
            '<a class="topic" href="' +
            topicUrl(g, i + 1) +
            '"><div class="topic-art swatch t' +
            i +
            '"><span class="module-num">CHỦ ĐỀ ' +
            pad(i + 1) +
            '</span><img src="art/topic-' +
            i +
            '.png" alt=""></div><div class="topic-body"><div><h3>' +
            esc(m) +
            '</h3><span class="small">Tiết ' +
            pad(a) +
            "–" +
            pad(b) +
            " · " +
            (p.done
              ? p.done + "/" + count + " hoàn thành"
              : count + " tiết học") +
            '</span></div><span class="arrow" aria-hidden="true">↗</span></div></a>'
          );
        })
        .join("") ||
      '<div class="empty"><p>' +
        (f === 1
          ? "Em chưa có chủ đề đang học."
          : "Chưa có chủ đề hoàn thành.") +
        '</p><button class="quiet" id="all">Xem tất cả chủ đề</button></div>';
    if ($("#all"))
      $("#all").onclick = () => {
        $("#filter").selectedIndex = 0;
        show();
      };
  };
  gradeEvents();
  QuickPractice.bindReminder(g,c);
  $("#filter").onchange = show;
  show();
}
function topic(g, u, c) {
  const [a, b] = bounds(u),
    done = progress(g, a, b).done;
  main.innerHTML =
    back(url(g), names[g]) +
    '<div class="detail-head"><div class="kicker">Chủ đề ' +
    pad(u) +
    " · " +
    names[g] +
    "</div><h1>" +
    esc(c.modules[u - 1]) +
    '</h1><p class="sub">Tiết ' +
    a +
    "–" +
    b +
    " · " +
    done +
    " / " +
    (b - a + 1) +
    ' tiết hoàn thành</p></div><div class="lesson-list">' +
    c.lessons
      .slice(a - 1, b)
      .map((l, i) => {
        const n = a + i,
          r = record(g, n);
        return (
          '<a href="' +
          url(g, n) +
          '" class="lesson-link"><span class="lesson-no">' +
          pad(n) +
          "</span><div><strong>" +
          esc(l.title) +
          '</strong><span class="small">' +
          (r.done
            ? n > 25
              ? "Đã lưu sản phẩm"
              : "Đã làm đúng"
            : r.open
              ? "Đang học"
              : n > 25
                ? "Thực hành đồ án"
                : "Luyện tập") +
          '</span></div><span class="arrow" aria-hidden="true">' +
          (r.done ? "✓" : "→") +
          "</span></a>"
        );
      })
      .join("") +
    "</div>" + StageExams.topicCard(g, u);
  main.append(topicPractice(g, u, c));
}
function topicPractice(g, u, c) {
  return extraPractice(c.topicPractice[u-1], {
    title: "Thử thêm · " + c.modules[u-1],
    listen: g <= 2 && canRead ? readQuestion : null,
  });
}
const hues = [
  "#fffdf6",
  "#29493d",
  "#77b789",
  "#ad92dc",
  "#f3b36e",
  "#74a9d2",
  "#db8286",
];
function hasWork(r) {
  return Boolean(
    r.note?.trim() ||
    r.code?.program?.trim() ||
    /[1-6]/.test(r.grid || "") ||
    r.experiment?.result ||
    r.experiment?.dayA?.length ||
    Array.isArray(r.experiment?.booked) ||
    r.experiment?.rows?.some((row) => row.some((cell) => cell.trim())),
  );
}
const canRead = !!(window.speechSynthesis && window.SpeechSynthesisUtterance);
let reading;
function stopReading() {
  reading = null;
  $("#read-status")?.remove();
  if (canRead) speechSynthesis.cancel();
}
function readQuestion(text) {
  stopReading();
  const trigger = document.activeElement;
  function fallback() {
    if ($("#read-status")) return;
    const message = document.createElement("p");
    message.id = "read-status";
    message.className = "info";
    message.setAttribute("role", "status");
    message.textContent = "Máy chưa đọc được. Con có thể nhờ người lớn đọc cùng nhé.";
    if (main.contains(trigger) && trigger !== main) trigger.after(message);
    else main.prepend(message);
  }
  if (!canRead) return fallback();
  const directions = { "↑": "lên", "→": "sang phải", "↓": "xuống", "←": "sang trái" };
  const utterance = new SpeechSynthesisUtterance(
    text.replace(/[↑→↓←]/g, arrow => " " + directions[arrow] + " "),
  );
  utterance.lang = "vi-VN";
  utterance.rate = 0.88;
  reading = utterance;
  utterance.onerror = event => {
    if (reading === utterance && !["canceled", "interrupted"].includes(event.error)) fallback();
  };
  try {
    speechSynthesis.speak(utterance);
  } catch {
    fallback();
  }
}
function teachingPanel(g, u, l, guide) {
  const choices = (g + u) % 2 ? [guide.answer, guide.alternative] : [guide.alternative, guide.answer];
  return `<section class="panel teaching-panel" aria-labelledby="teaching-title">
    <h2 id="teaching-title" tabindex="-1">${u === 6 ? "Nhiệm vụ của em" : "Cùng xem cách làm"}</h2>
    <p>${esc(u === 6 ? l.task : l.example)}</p>
    ${l.starter ? `<p class="info">${esc(l.starter)}</p>` : ""}
    ${g <= 2 && canRead ? '<button class="quiet" type="button" id="hear-model">Nghe cách làm</button>' : ""}
    <details class="section-tools" id="topic-example">
      <summary>Ví dụ của chủ đề · ${esc(guide.title)}</summary>
      <p>${esc(guide.example)}</p>
      ${g <= 2 && canRead ? '<button class="quiet" type="button" id="hear-example">Nghe ví dụ và câu hỏi</button>' : ""}
      <fieldset class="example-check"><legend>${esc(guide.question)}</legend>
        <div class="options">${choices.map(choice =>
          `<button class="option" type="button" data-example-choice aria-pressed="false">${esc(choice)}</button>`
        ).join("")}</div>
      </fieldset>
      <p class="example-feedback" role="status" aria-live="polite"></p>
    </details>
  </section>`;
}

function bindTeachingPanel(guide) {
  const model = $("#hear-model");
  if (model) model.onclick = () => readQuestion($(".teaching-panel > p").textContent);
  const example = $("#topic-example");
  const choices = $$("[data-example-choice]", example);
  const feedback = $(".example-feedback", example);
  for (const choice of choices) {
    choice.onclick = () => {
      for (const button of choices) button.setAttribute("aria-pressed", String(button === choice));
      const lead = choice.textContent === guide.answer ? "Đúng rồi. " : "Em thử lại nhé. ";
      feedback.textContent = lead + guide.why;
    };
  }
  const listen = $("#hear-example", example);
  if (listen) listen.onclick = () =>
    readQuestion([guide.example, guide.question, ...choices.map(button => button.textContent), feedback.textContent].join(" "));
}
let refreshOutline;
function lesson(g, n, c) {
  const l = c.lessons[n - 1],
    u = unitOf(n),
    guide = n === 35 ? null : c.guides?.[u - 1],
    project = n > 25;
  const r = record(g, n);
  const action = !project ? "Thực hành" : n === 35 ? "Tự làm" : g <= 2 ? "Làm thử" : "Làm đồ án";
  const stages = ["Dự đoán", action, g <= 2 ? "Xem lại" : "Đối chiếu"];
  const reference = `<details class="panel"><summary>Học liệu của lớp</summary><p>${esc(l.materials)}</p>${
    n === 35 ? "" : c.cards
          .map(([title, body]) => `<h3>${esc(title)}</h3><p>${esc(body)}</p>`)
          .join("")
  }</details>`;
  main.innerHTML =
    back(topicUrl(g, u), c.modules[u - 1]) +
    `
    <div class="detail-head lesson-heading"><div class="kicker">${names[g]} · Tiết ${pad(n)} / 35</div>
      <h1>${esc(l.title)}</h1><p class="sub">${c.minutes} phút gợi ý cho cả tiết</p>
    </div>
    <div class="lesson-stages" role="group" aria-label="Các bước của tiết học">
      ${stages.map((s, i) => `<button type="button" data-stage="${i}" aria-controls="stage-${i}"><b>${i + 1}</b> ${s}</button>`).join("")}
    </div>
    ${g === 8 && [1, 2, 5].includes(n)
      ? `<request-lesson data-lesson="${n}" data-question="${esc(l.question)}"></request-lesson>`
      : ""}
    <div class="layout lesson-body${g <= 2 ? " early" : ""}"><div class="stack">
      <section class="panel lesson-start" id="stage-0">
        <div class="prediction-heading"><img src="art/topic-${u - 1}.png" width="56" height="49" alt="">
          <h2 tabindex="-1">${n === 35 ? "Thử thách cá nhân" : g === 0 ? "Con thử đoán nhé" : "Em dự đoán điều gì?"}</h2></div>
        ${project ? `<p class="info">${esc(l.task)}</p>` : ""}
        <p class="prompt">${esc(l.question)}</p>
        ${g <= 2 && canRead ? '<button id="hear-question" class="quiet">Nghe câu hỏi</button>' : ""}
        <p class="small">${g === 0 ? "Con có thể chỉ tay hoặc nói rồi sang bước 2." : "Em có thể nghĩ trong đầu rồi sang bước 2."}</p>
        <details class="section-tools" ${r.prediction ? "open" : ""}><summary>Ghi lại dự đoán (tùy chọn)</summary>
          <label class="field">Dự đoán của em<textarea id="prediction" maxlength="1600" rows="2"></textarea></label>
        </details>
        <div class="actions"><button class="primary" data-go="1">${action} →</button></div>
      </section>
      <section id="stage-1" class="stack">
        ${guide ? teachingPanel(g, u, l, guide) : ""}
        ${n === 35 ? `<div class="panel"><h2 tabindex="-1">Nhiệm vụ cá nhân</h2><p>${esc(l.task)}</p></div>` : ""}
        ${g === 0 && ((n >= 11 && n <= 20) || project) ? `<section class="panel" id="robot-lab" aria-labelledby="robot-title">
          <div class="robot-heading"><h2 id="robot-title" tabindex="-1">Sa bàn robot</h2>
          ${canRead ? '<button class="secondary" type="button" id="hear-robot">🔊 Nghe cách chơi</button>' : ""}</div>
          <div id="lab-content"></div></section>` : ""}
        ${project ? "" : '<section class="panel" id="quiz" aria-label="Bài luyện tương tác"></section>'}
        <section class="panel" id="workspace"></section>
        <div class="actions"><button class="secondary" data-go="2">Đối chiếu bài làm →</button></div>
      </section>
      <section id="stage-2" class="stack">
        <div class="panel"><h2 tabindex="-1">So với dự đoán ban đầu</h2>
          <dl class="evidence"><dt>Em đã dự đoán</dt><dd id="review-guess"></dd>
            ${l.example ? `<dt>Giải thích câu mở đầu</dt><dd>${esc(l.example)}</dd>` : ""}
            <dt>${project ? "Sản phẩm" : "Lần kiểm tra gần nhất"}</dt><dd id="review-outcome"></dd></dl>
          <div id="review-criterion"></div>
          <p class="info" id="review-ai" hidden></p>
          <label class="field">Em phát hiện hoặc sửa được điều gì? (tùy chọn)
            <textarea id="reflection" maxlength="1600" rows="2"></textarea></label>
          <button class="quiet" data-go="1">← Trở lại bài làm</button>
        </div>
        <div id="after"></div>
      </section>
    </div><aside class="stack">
      ${n !== 35 ? `<details class="panel"><summary>Dành cho người hướng dẫn</summary>
        <p>${esc(l.demo)}</p><p class="info">${esc(l.support)}</p>
        ${!project ? `<h3>Hoạt động cùng lớp</h3><p>${esc(l.task)}</p>` : ""}
        <h3>Dấu hiệu đạt yêu cầu</h3><p>${esc(l.criterion)}</p></details>` : ""}
      ${reference}
      <div class="panel"><h2>Trong chủ đề này</h2><p class="small">${esc(c.modules[u - 1])}</p>
        <div class="actions">${n > bounds(u)[0] ? link(url(g, n - 1), "← Tiết " + (n - 1)) : ""}${link(topicUrl(g, u), "Danh sách tiết")}</div>
      </div></aside></div>`;

  const groups = c.modules.map((name, index) => {
    const [first, last] = bounds(index + 1);
    const items = c.lessons.slice(first - 1, last).map(({ title }, offset) => ({
      title,
      href: url(g, first + offset),
      current: first + offset === n,
      completed: () => record(g, first + offset).done,
    }));
    return { name, items };
  });
  refreshOutline = K12UI.outline(main, names[g] + " · Tin học", groups, "tiết đã xong");
  const demo = $("request-lesson");
  if (demo) import("./request/main.js").catch(() => {
    demo.textContent = "Chưa tải được mô hình 3D. " + l.example;
  });

  if (!project) quiz(g, n, c);
  if (guide) {
    bindTeachingPanel(guide);
    const example = c.stageExamples?.[n - 1];
    if (example) $("#topic-example").before(K12Stage.button(
      K12Course.compare("cs", l.title, g <= 2, example, l.question, l.selfCheck || l.example, c.stageFigures?.[n]),
      stopReading
    ));
  }
  workspace(g, n, l);
  $("#prediction").value = r.prediction || "";
  $("#reflection").value = r.reflection || "";
  $("#prediction").oninput = (e) => patch(g, n, { prediction: e.target.value });
  $("#reflection").oninput = (e) => patch(g, n, { reflection: e.target.value });
  K12PhotoInput.attach($("#prediction"));
  K12PhotoInput.attach($("#reflection"));
  if ($("#hear-question"))
    $("#hear-question").onclick = () => readQuestion((project ? l.task + " " : "") + l.question);
  if (n === (project ? 34 : bounds(u)[1]))
    $("#stage-2").append(topicPractice(g, u, c));

  function show(stage, focus) {
    if (focus) stopReading();
    if (demo) demo.hidden = stage !== 0;
    $$(".lesson-stages button").forEach((b, i) => {
      if (i === stage) b.setAttribute("aria-current", "step");
      else b.removeAttribute("aria-current");
      $("#stage-" + i).hidden = i !== stage;
    });
    if (stage === 2) after(g, n, l);
    if (focus) {
      const title = $("#stage-" + stage + " h2");
      title.tabIndex = -1;
      title.focus();
    }
  }
  const initial = [0, 1, 2].includes(r.stage)
    ? r.stage
    : r.done
      ? 2
      : r.open
        ? 1
        : 0;
  patch(g, n, { open: true, stage: initial });
  $$("[data-stage], [data-go]", main).forEach((button) => {
    button.onclick = () => {
      const stage = Number(button.dataset.stage ?? button.dataset.go);
      patch(g, n, { stage });
      show(stage, true);
    };
  });
  show(initial, false);
}
function after(g, n, l) {
  const r = record(g, n),
    dest = n === 35 ? url(g) : url(g, n + 1);
  const correct = r.checkedCorrect ?? r.last;
  const ai = $("#review-ai");
  ai.hidden = !(r.aiReview && r.aiReview.answer === r.note?.trim() && n !== 35);
  ai.textContent = ai.hidden ? "" : "Nhận xét AI · " + K12Assessment.summary(r.aiReview);
  $("#review-guess").textContent =
    r.prediction?.trim() || "Em có thể kể lại dự đoán của mình.";
  if (n > 25) {
    $("#review-outcome").textContent = r.done
      ? "Đã lưu sản phẩm của tiết này."
      : hasWork(r)
        ? "Có bản nháp. Em có thể quay lại thử và xác nhận sản phẩm."
        : "Em chưa lưu sản phẩm.";
    const evidence = [
      r.note?.trim(),
      r.code?.output?.trim(),
      r.experiment?.result?.trim(),
    ]
      .filter(Boolean)
      .map((text) => (text.length > 250 ? text.slice(0, 250) + "…" : text));
    if (r.experiment?.rows?.length)
      evidence.push(
        "Bảng thực nghiệm có " + r.experiment.rows.length + " hàng.",
      );
    if (/[1-6]/.test(r.grid || ""))
      evidence.push("Đã lưu hình vẽ trên bảng ô vuông.");
    if (evidence.length)
      $("#review-outcome").textContent += "\n" + evidence.join("\n");
  } else {
    const outcome =
      correct === true
        ? "Đã trả lời đúng."
        : correct === false
          ? "Câu trả lời vừa thử chưa đúng."
          : r.attempts
            ? "Em đang sửa câu trả lời."
            : "Em chưa kiểm tra câu trả lời.";
    $("#review-outcome").textContent =
      (r.checkedAnswer ? "Câu em đã kiểm tra: " + r.checkedAnswer + ". " : "") +
      outcome +
      (r.attempts ? " Số lượt kiểm tra: " + r.attempts + "." : "");
  }
  const review = $("#review-criterion");
  review.replaceChildren();
  if (n > 25 && (n !== 35 || r.done)) {
    review.innerHTML = '<h3>' + (r.done ? 'Tự kiểm sản phẩm' : 'Em đã làm được điều này chưa?') +
      '</h3><p class="info">' + esc(l.selfCheck) + '</p>' +
      (r.done ? '<details class="section-tools"><summary>Xem tiêu chí đối chiếu</summary><p>' +
        esc(l.criterion) + '</p></details>' : "");
  } else if (n <= 25 && r.last === false) {
    const hint = document.createElement("p");
    hint.className = "info";
    hint.textContent = $("#feedback").textContent;
    review.append(hint);
  }
  if (n === 35 && r.done)
    review.append(K12Stage.button(K12Course.reflect(l, g <= 2), stopReading));
  const summary = $("#after");
  summary.replaceChildren();
  if (!r.done) return;
  let title = "Đã hoàn thành bài luyện";
  let detail = "Em đã làm đúng bài kiểm tra nhanh ở tiết này.";
  if (n > 25) {
    title = "Đã ghi nhận sản phẩm";
    detail = "Em có thể mở lại bài làm trong Sổ tay để trình bày với thầy cô.";
  } else if (correct === false) {
    title = "Em đã làm đúng ở lượt trước";
    detail = "Kết quả trước vẫn được giữ. Chọn “Trở lại bài làm” để sửa và kiểm tra lại lượt này.";
  }
  const endOfUnit = n === bounds(unitOf(n))[1];
  summary.innerHTML =
    '<section class="panel done"><h2>' + title + "</h2><p>" + detail + "</p>" +
    '<div class="actions">' +
    (endOfUnit ? link(StageExams.url(g, unitOf(n)), "Kiểm tra cuối giai đoạn", "primary") : "") +
    link(dest, n === 35 ? "Về lớp học →" : "Học tiết " + (n + 1) + " →", endOfUnit ? "secondary" : "primary") +
    "</div></section>";
}
function shuffle(length, seed) {
  const list = Array.from({ length }, (_, i) => i);
  for (let i = length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = Math.floor((seed / 2 ** 32) * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}
function quiz(g, n, c) {
  const [raw, ...answers] = c.activities[n - 1],
    order = raw[0] === ">",
    numeric = raw[0] === "#",
    q = order || numeric ? raw.slice(1) : raw;
  let r = record(g, n),
    picked = Array.isArray(r.picked) ? [...r.picked] : [];
  const seed = (g + 3) * 2654435761 + n * 98765431;
  const deck = shuffle(answers.length, seed);
  if (order && deck.every((val, i) => val === i)) deck.push(deck.shift());
  const quizBox = $("#quiz");
  quizBox.innerHTML =
    '<div class="row"><span class="tag">' +
    "Luyện tập · " + (order ? "Xếp thẻ" : numeric ? "Điền số" : "Chọn đáp án") +
    "</span>" +
    (g <= 2 && canRead
      ? '<button id="listen" class="quiet" aria-label="Nghe câu hỏi và lựa chọn">◖)) Nghe đề</button>'
      : "") +
    '</div><h2 class="prompt" style="margin-top:14px">' +
    esc(q) +
    '</h2><form id="answer">' +
    (numeric
      ? '<label class="field">Kết quả của em<input id="number" type="number" step="any" required value="' +
        esc(r.number ?? "") +
        '"></label>'
      : (order
          ? '<p class="small">Chạm các thẻ theo thứ tự. Em có thể bỏ thẻ cuối để xếp lại.</p><div id="sequence" class="sequence" aria-live="polite"></div>'
          : "") + '<div class="options" id="choices"></div>') +
    '<div class="actions"><button class="primary" id="check">Kiểm tra</button>' +
    (order
      ? '<button type="button" class="secondary" id="undo">Bỏ thẻ cuối</button>'
      : "") +
    '</div></form><p class="feedback" id="feedback" role="status"></p>' +
    (order
      ? '<button class="secondary" id="repair" hidden>Sửa từ thẻ bị lệch</button>'
      : "") +
    (g <= 2 && canRead
      ? '<button class="quiet" type="button" id="hear-feedback" hidden>Nghe nhận xét</button>'
      : "") +
    '<button class="secondary" data-go="2" id="quiz-review" hidden>Xem phần đối chiếu →</button>';
  const feedback = $("#feedback");
  const listenFeedback = $("#hear-feedback");
  if (listenFeedback) listenFeedback.onclick = () => readQuestion(feedback.textContent);
  function controls() {
    $("#quiz-review").hidden = true;
    if (listenFeedback) listenFeedback.hidden = true;
    if (order) $("#repair").hidden = true;
    if (!numeric) {
      const parent = $("#choices");
      parent.innerHTML = "";
      for (const i of deck) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "option";
        b.textContent = answers[i];
        b.setAttribute("aria-pressed", String(picked.includes(i)));
        b.disabled = order && picked.includes(i);
        b.onclick = () => {
          picked = order ? [...picked, i] : [i];
          patch(g, n, { picked, last: null });
          feedback.textContent = "";
          controls();
          const focusIndex = order ? deck.find((x) => !picked.includes(x)) : i;
          (focusIndex === undefined
            ? $("#check")
            : parent.children[deck.indexOf(focusIndex)]
          ).focus();
        };
        parent.append(b);
      }
      if (order) {
        $("#sequence").textContent = picked.length
          ? picked.map((i) => answers[i]).join(" → ")
          : "Chưa có thẻ";
        $("#undo").disabled = !picked.length;
      }
    }
    $("#check").disabled = order
      ? picked.length !== answers.length
      : !numeric && !picked.length;
  }
  if (numeric)
    $("#number").oninput = (e) => {
      patch(g, n, { number: e.target.value, last: null });
      feedback.textContent = "";
      $("#quiz-review").hidden = true;
      if (listenFeedback) listenFeedback.hidden = true;
    };
  if (order)
    $("#undo").onclick = () => {
      picked.pop();
      patch(g, n, { picked, last: null });
      feedback.textContent = "";
      controls();
    };
  const showFeedback = (ok) => {
    $("#quiz-review").hidden = !ok;
    if (listenFeedback) listenFeedback.hidden = false;
    if (order) $("#repair").hidden = ok;
    const firstMismatch = picked.findIndex((value, i) => value !== i);
    feedback.classList.toggle("wrong", !ok);
    const l = c.lessons[n - 1];
    feedback.textContent = ok
      ? (order ? "Đúng thứ tự! " : "Chính xác! ") +
        (order ? answers.join(" → ") : answers[0])
      : order
        ? "Thứ tự bắt đầu lệch ở thẻ số " +
          (firstMismatch + 1) +
          ". " + l.retryHint
        : numeric
          ? "Thử lại nhé. " + l.retryHint
          : l.choiceHints[picked[0] - 1] || "Em chọn lại một đáp án rồi kiểm tra nhé.";
  };
  if (order)
    $("#repair").onclick = () => {
      const at = picked.findIndex((value, i) => value !== i);
      if (at < 0) return;
      picked = picked.slice(0, at);
      patch(g, n, { picked, last: null });
      controls();
      feedback.textContent = at
        ? "Đã giữ " + at + " thẻ đầu đúng thứ tự."
        : "Em hãy chọn thẻ đầu tiên.";
      $("#choices button:not(:disabled)").focus();
    };
  $("#answer").onsubmit = (e) => {
    e.preventDefault();
    r = record(g, n);
    const ok = numeric
      ? $("#number").value !== "" &&
        Number($("#number").value) === Number(answers[0])
      : order
        ? picked.length === answers.length && picked.every((v, i) => v === i)
        : picked[0] === 0;
    patch(g, n, {
      attempts: (r.attempts || 0) + 1,
      checkedAnswer: numeric
        ? $("#number").value
        : picked.map((i) => answers[i]).join(" → "),
      checkedCorrect: ok,
      last: ok,
      done: !!r.done || ok,
    });
    showFeedback(ok);
    after(g, n, c.lessons[n - 1]);
  };
  if ($("#listen"))
    $("#listen").onclick = () =>
      readQuestion(numeric ? q : [q, ...deck.map(i => answers[i])].join(". "));
  controls();
  if (r.last === false || r.last === true) showFeedback(r.last);
}

function workspace(g, n, l) {
  const project = n > 25,
    r = record(g, n);
  const language = codeLabLanguage(g, n);
  const instrument =
    g === 5 && n >= 16 && n <= 20
      ? temperatureLab
      : g === 10 && n >= 12 && n <= 20
        ? bookingLab
        : null;
  const robot = $("#robot-lab");
  const hasLab = !robot && (
    project ||
    instrument ||
    (g === 1 && n >= 6 && n <= 20) ||
    (g === 2 && n <= 20));
  const holder = $("#workspace");
  const owner = active;
  holder.innerHTML =
    "<h2>" +
    (n === 35 ? "Bài làm cá nhân" : project ? (g <= 2 ? "Góc thực hành" : "Bàn làm đồ án") : "Sổ tay và thực hành thêm") +
    '</h2><p class="small">' +
    (project
      ? (g <= 2 ? "Em có thể vẽ hoặc chơi thử rồi đánh dấu xác nhận bên dưới." : "Viết, vẽ hoặc làm thử. Kiểm lại sản phẩm rồi đánh dấu xác nhận bên dưới.")
      : "Phần này tùy chọn. Em có thể ghi lại cách làm hoặc thử hoạt động cùng lớp.") +
    "</p>" +
    (project ? "" : '<details class="section-tools"><summary>Hoạt động cùng lớp</summary><p>' +
      esc(l.task) + '</p><p class="info">' + esc(l.criterion) + '</p></details>') +
    (project && n > 26 && !hasWork(r) && hasWork(record(g, n - 1))
      ? '<button class="quiet copy" id="copy">Dùng bản làm của tiết trước</button>'
      : "") +
    '<div class="project-work"><label class="field">' +
    (project ? "Bài làm của em" : "Ghi chép của em") +
    '<textarea id="note" rows="4" maxlength="20000" placeholder="' +
    (g <= 2
      ? "Em có thể vẽ ở bên dưới."
      : "Viết ý tưởng, đoạn mã hoặc kết quả em quan sát được…") +
    '"></textarea></label></div>' +
    (language
      ? '<details class="section-tools" id="program"><summary>Viết và chạy ' +
        (language === "sql" ? "SQL" : "Python") +
        '</summary><div id="code-editor"></div></details>'
      : "") +
    '<details class="section-tools" id="sketch"><summary>Vẽ trên bảng ô vuông</summary><div id="draw-tools"></div></details>' +
    (hasLab
      ? '<details class="section-tools" id="lab"><summary>' +
        (g === 1
          ? "Sân khấu của em"
          : g === 2
            ? "Máy tạo nhịp"
            : instrument === temperatureLab || (project && g === 5)
              ? "Thử với biểu đồ nhiệt độ"
              : instrument === bookingLab
                ? "Mô phỏng lịch đặt phòng"
                : "Bảng thực nghiệm") +
        '</summary><div id="lab-content"></div></details>'
      : "") +
    '<p class="saved-at" id="saved">' +
    (hasWork(r)
      ? "Đã giữ bản làm trong hồ sơ này."
      : "Bản làm tự lưu trên thiết bị này.") +
    "</p>" +
    (project
      ? '<div class="choice-list"><label><input id="review" type="checkbox"' +
        (r.done ? " checked" : "") +
        "> " +
        esc(l.selfCheck) +
        '</label></div>' +
        (g <= 2 && canRead ? '<button type="button" class="quiet" id="hear-check">Nghe câu tự kiểm</button>' : "") +
        '<button class="primary" id="finish"' +
        (r.done ? " disabled" : "") +
        ">" +
        (r.done ? "Đã hoàn thành" : "Hoàn thành tiết") +
        '</button><p class="feedback wrong" id="work-msg" role="status"></p>'
      : "");
  const note = $("#note");
  K12PhotoInput.attach(note);
  note.value = r.note || "";
  if (n !== 35) {
    const panel = document.createElement("details");
    panel.className = "section-tools";
    panel.innerHTML = '<summary>Nhờ AI nhận xét phần trả lời viết</summary><p></p><div></div>';
    panel.querySelector("p").textContent = "Nhiệm vụ: " + l.task + " Viết lời giải hoặc mô tả sản phẩm vào ô bài làm ở trên.";
    note.closest(".project-work").after(panel);
    K12Assessment.attach(panel.querySelector("div"), note, {
      context: {
        subject: "computer-science", grade: g, lesson: n,
        title: l.title, task: l.task, criterion: l.criterion,
      },
      saved: r.aiReview,
      save(review) {
        if (holder.isConnected && active === owner && record(g,n).note?.trim() === review.answer) {
          patch(g,n,{aiReview:review});
          after(g,n,l);
        }
      }
    });
  }
  function changed(changes) {
    if (!holder.isConnected || owner !== active) return;
    patch(g, n, project ? { ...changes, done: false } : changes);
    $("#copy")?.remove();
    $("#saved").textContent = "Đã ghi bản làm trong hồ sơ này.";
    if (project) {
      $("#review").checked = false;
      $("#finish").disabled = false;
      $("#finish").textContent = "Hoàn thành tiết";
      $("#work-msg").textContent = "";
      after(g, n, l);
    }
  }
  note.oninput = () => changed({ note: note.value, aiReview: null });
  if ($("#copy"))
    $("#copy").onclick = () => {
      const old = record(g, n - 1);
      changed({
        aiReview: null,
        note: old.note || "",
        grid: old.grid || "",
        experiment: old.experiment || null,
        code: old.code || null,
      });
      workspace(g, n, l);
    };
  if (language)
    $("#program").ontoggle = (e) => {
      if (!e.target.isConnected || !e.target.open) return;
      const host = $("#code-editor");
      if (!host.childNodes.length)
        mountCodeLab(host, language, g, n, record(g, n).code, (code) =>
          changed({ code }),
        );
    };
  // Put the main project tools before the optional written notes, especially on phones.
  if (project) {
    const tools = g <= 2 ? ["#lab", "#sketch"] : ["#program", "#lab"];
    for (const selector of tools) {
      const tool = $(selector, holder);
      if (tool) $(".project-work", holder).before(tool);
    }
  } else {
    for (const selector of ["#program", "#lab"]) {
      const tool = $(selector, holder);
      if (!tool) continue;
      const launch = document.createElement("button");
      launch.type = "button";
      launch.className = selector === "#program" ? "secondary" : "quiet";
      const summary = $("summary", tool);
      const label = selector === "#program"
        ? "Thử " + (language === "sql" ? "SQL" : "Python")
        : summary.textContent;
      launch.textContent = label + " →";
      launch.onclick = () => {
        tool.open = true;
        summary.focus();
        summary.scrollIntoView({ block: "start" });
      };
      $("#quiz .actions").append(launch);
    }
  }
  $("#sketch").ontoggle = (e) => {
    if (e.target.isConnected && e.target.open && !$("#board"))
      drawBoard(record(g, n).grid || "", (grid) => changed({ grid }));
  };
  if (robot) {
    miniLab(g, n, r.experiment, data => changed({experiment:data}));
    const listen = $("#hear-robot", robot);
    if (listen) listen.onclick = () => readQuestion($("#lab-content p", robot).textContent);
  } else if (hasLab) {
    $("#lab").ontoggle = (e) => {
      if (
        !e.target.isConnected ||
        !e.target.open ||
        $("#lab-content").childNodes.length
      )
        return;
      const state = record(g, n).experiment;
      if (instrument)
        instrument($("#lab-content"), state, (data) =>
          changed({ experiment: data }),
        );
      else if (g <= 2)
        miniLab(g, n, state, (data) => changed({ experiment: data }));
      else dataTable(g, state, (data) => changed({ experiment: data }), l.plotPractice);
    };
  }
  if (project) {
    const hearCheck = $("#hear-check");
    if (hearCheck) hearCheck.onclick = () => readQuestion(l.selfCheck);
    $("#finish").onclick = () => {
      const msg = $("#work-msg");
      if (!hasWork(record(g, n))) {
        msg.textContent =
          "Hãy lưu một nét vẽ, một dòng bài làm hoặc một lượt thực nghiệm trước.";
        return;
      }
      if (!$("#review").checked) {
        msg.textContent =
          "Em hãy kiểm tra sản phẩm và đánh dấu vào ô xác nhận.";
        return;
      }
      patch(g, n, { done: true });
      msg.textContent = "";
      $("#finish").disabled = true;
      $("#finish").textContent = "Đã hoàn thành";
      $('[data-stage="2"]').click();
    };
  }
}
function drawBoard(saved, commit) {
  const grid = (/^[0-6]{96}$/.test(saved) ? saved : "0".repeat(96))
    .split("")
    .map(Number);
  let pen = 1,
    painting = false,
    index = 0,
    visited = false;
  const labels = [
    "Tẩy",
    "Mực đậm",
    "Xanh lá",
    "Tím",
    "Cam",
    "Xanh dương",
    "Hồng",
  ];
  $("#draw-tools").innerHTML =
    '<p class="small">Chọn màu rồi chạm hoặc tô lên các ô. Dùng phím mũi tên để di chuyển và phím cách để tô.</p><div class="colors"></div><div class="grid-draw" id="board" role="group" aria-label="Bảng vẽ 12 cột 8 hàng"></div>';
  const board = $("#board"),
    colors = $(".colors", $("#draw-tools"));
  function choose() {
    [...colors.children].forEach((el, i) => {
      el.setAttribute("aria-pressed", String(i === pen));
      el.textContent = i === 0 ? "×" : i === pen ? "✓" : "";
    });
  }
  labels.forEach((label, i) => {
    const b = document.createElement("button");
    b.className = "color";
    b.style.background = hues[i];
    b.style.color = i === 1 ? "white" : "#20392b";
    b.setAttribute("aria-label", label);
    b.title = label;
    b.onclick = () => {
      pen = i;
      choose();
    };
    colors.append(b);
  });
  choose();
  function tint(i) {
    const cell = board.children[i];
    cell.style.background = hues[grid[i]];
    cell.setAttribute(
      "aria-label",
      "Hàng " +
        (Math.floor(i / 12) + 1) +
        ", cột " +
        ((i % 12) + 1) +
        ", " +
        (grid[i] ? labels[grid[i]] : "trống"),
    );
  }
  function move(i, focus) {
    board.children[index].tabIndex = -1;
    index = i;
    board.children[i].tabIndex = 0;
    if (focus) board.children[i].focus();
  }
  function paint(i) {
    if (grid[i] !== pen) {
      grid[i] = pen;
      tint(i);
      visited = true;
    }
  }
  function flush() {
    if (visited) {
      commit(grid.join(""));
      visited = false;
    }
    painting = false;
  }
  grid.forEach((_, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "cell";
    b.dataset.i = i;
    b.tabIndex = i === 0 ? 0 : -1;
    board.append(b);
    tint(i);
    b.onclick = (e) => {
      if (e.detail === 0) {
        paint(i);
        flush();
      }
    };
  });
  board.onpointerdown = (e) => {
    const cell = e.target.closest(".cell");
    if (!cell) return;
    e.preventDefault();
    move(+cell.dataset.i, false);
    painting = true;
    board.setPointerCapture(e.pointerId);
    paint(index);
  };
  board.onpointermove = (e) => {
    if (!painting) return;
    const el = document.elementFromPoint(e.clientX, e.clientY);
    if (el?.parentNode === board) paint(+el.dataset.i);
  };
  board.onpointerup =
    board.onpointercancel =
    board.onlostpointercapture =
      flush;
  board.onkeydown = (e) => {
    const steps = { ArrowRight: 1, ArrowLeft: -1, ArrowUp: -12, ArrowDown: 12 };
    if (e.key in steps) {
      e.preventDefault();
      move(Math.max(0, Math.min(95, index + steps[e.key])), true);
    }
  };
}
const tableTemplates = {
  3: [
    ["Vật", "Vật liệu", "Nhánh dự đoán", "Kết quả"],
    ["Lon", "Kim loại", "", ""],
  ],
  4: [
    ["Ảnh / ván", "Nhãn thật / điểm đầu", "Dự đoán", "Kết quả"],
    ["T1 • cốc nền xanh", "Cốc", "", ""],
  ],
  5: [
    ["Giờ", "Ngày A (°C)", "Ngày B (°C)", "Nhận xét"],
    ["08:00", "26", "25", ""],
    ["10:00", "28", "29", ""],
    ["12:00", "30", "29", ""],
  ],
  6: [
    ["Tuổi", "Nhánh dự đoán", "Giá (đồng)", "Tổng sau"],
    ["5", "", "", ""],
    ["6", "", "", ""],
    ["12", "", "", ""],
  ],
  7: [
    ["Mã sách", "Tên", "Người mượn", "Trạng thái"],
    ["S01", "Gió", "", "Rảnh"],
  ],
  8: [
    ["Mã học sinh", "CLB", "Thao tác", "Kết quả"],
    ["H01", "C01", "Đăng ký", ""],
  ],
  9: [
    ["Góp ý", "Nhãn thật", "Dự đoán", "Ghi chú"],
    ["Đèn cầu thang hỏng", "CS", "", ""],
  ],
  10: [
    ["Mã phòng", "Ngày", "Khung", "Trạng thái"],
    ["P01", "08/03", "K1", "Đã đặt"],
    ["P02", "08/03", "K1", "Đã đặt"],
  ],
  11: [
    ["Câu hỏi", "Nguồn", "Trả lời", "Đối chiếu"],
    ["Thời hạn mượn hiện hành?", "", "", ""],
  ],
  12: [
    ["Tình huống", "Dự kiến", "Thực tế", "Thay đổi"],
    ["Mượn D01 đang rảnh", "", "", ""],
  ],
};
function dataTable(g, state, commit, plotPractice) {
  const [head, ...sample] = tableTemplates[g];
  let rows = (state?.rows || sample).map((row) => [...row]);
  let compareDay = false;
  const area = $("#lab-content");
  function draw() {
    area.innerHTML =
      '<p class="small">' + (g === 5
        ? "Sửa số trong bảng để xem biểu đồ bên dưới thay đổi. Kéo bảng sang ngang để xem các cột còn lại."
        : "Điền bảng theo nhiệm vụ của tiết. Em có thể sửa dữ liệu mẫu và thêm hàng để thử tình huống mới.") +
      '</p><div class="table-scroll" role="region" aria-label="Bảng thực nghiệm có thể cuộn ngang" tabindex="0"><table><thead><tr>' +
      head.map((h) => '<th scope="col">' + esc(h) + "</th>").join("") +
      '<th scope="col">Bỏ</th></tr></thead><tbody></tbody></table></div><button class="secondary" id="more-row">+ Thêm hàng</button>' +
      (g === 5 ? '<div class="choice-list"><label><input type="checkbox" id="compare-day">So sánh thêm với ngày B</label></div>' +
        '<p class="plot-status" role="status"></p><canvas class="weather-plot" width="640" height="352" aria-hidden="true"></canvas>' : "");
    if (g === 5) {
      const compare = $("#compare-day", area);
      compare.checked = compareDay;
      compare.onchange = () => {
        compareDay = compare.checked;
        updateTemperatureProject(area, rows, plotPractice);
      };
      updateTemperatureProject(area, rows, plotPractice);
    }
    const tbody = $("tbody", area);
    let selected;
    const fromPhoto = K12PhotoInput.buttonFor(() => selected);
    fromPhoto.textContent = "📷 Nhập ảnh vào ô đã chọn";
    fromPhoto.disabled = true;
    $("#more-row").before(fromPhoto);
    rows.forEach((row, i) => {
      const tr = tbody.insertRow();
      head.forEach((h, j) => {
        const td = tr.insertCell();
        const input = document.createElement("input");
        input.value = row[j] || "";
        input.maxLength = 400;
        input.setAttribute("aria-label", h + ", hàng " + (i + 1));
        input.onfocus = () => {
          selected = input; fromPhoto.disabled = false;
          fromPhoto.textContent = "📷 Nhập ảnh vào " + input.getAttribute("aria-label");
        };
        input.oninput = () => {
          row[j] = input.value;
          if (g === 5 && j < 3) updateTemperatureProject(area, rows, plotPractice);
          commit({ rows });
        };
        td.append(input);
      });
      const b = document.createElement("button");
      b.className = "secondary";
      b.textContent = "×";
      b.setAttribute("aria-label", "Bỏ hàng " + (i + 1));
      b.onclick = () => {
        rows.splice(i, 1);
        commit({ rows });
        draw();
      };
      tr.insertCell().append(b);
    });
    $("#more-row").disabled = rows.length >= 60;
    $("#more-row").onclick = () => {
      rows.push(head.map(() => ""));
      commit({ rows });
      draw();
      $("tbody tr:last-child input", area).focus();
    };
  }
  draw();
}
function miniLab(g, n, state, commit) {
  const area = $("#lab-content");
  let commands = [...(state?.commands || [])],
    target = state?.target ?? courses[g].lessons[n-1].robotTarget ?? (n === 35 ? 0 : 1),
    loops = state?.loops ?? 2;
  function robotRoute() {
    const path = [6];
    for (const command of commands) {
      const from = path[path.length - 1];
      const y = Math.floor(from / 3) + [-1, 0, 1, 0][command];
      const x = (from % 3) + [0, 1, 0, -1][command];
      if (y < 0 || y > 2 || x < 0 || x > 2) return { path, blocked: true };
      path.push(y * 3 + x);
    }
    return { path, blocked: false };
  }
  const vocab = [
    ["⬆️ Lên", "➡️ Phải", "⬇️ Xuống", "⬅️ Trái"],
    [
      "🚩 Bấm cờ",
      "👆 Chạm",
      "🐱 Mèo đi",
      "🐱 Mèo chào",
      "🐰 Thỏ đi",
      "🐰 Thỏ đáp",
    ],
    ["👏 Vỗ", "🦶 Giậm", "🙆 Giơ tay", "🦘 Nhảy", "➡️ Bước phải", "⬅️ Bước trái"],
  ][g];
  const publish = (result) =>
    commit({ commands: [...commands], target, loops, result });
  function refresh() {
    area.innerHTML =
      '<p class="small">' +
      [
        (courses[g].lessons[n-1].robotTask || "Chạm một ô để đặt gấu. Robot bắt đầu ở góc dưới bên trái.") + " Chạm các mũi tên rồi bấm Chạy thử.",
        "Chọn thẻ cờ hoặc chạm trước. Ghép việc của mèo hoặc thỏ vào sau. Bấm cờ hoặc chạm nhân vật ở dưới để diễn.",
        n > 25 ? "Ghép các thẻ của đoạn giữa. Máy chỉ đếm phách ở đoạn ấy. Em diễn phần chào đầu và cúi chào cuối ở ngoài." :
          "Chọn động tác và số lượt lặp. Mỗi thẻ là một phách. Chạy thử rồi đếm số phách.",
      ][g] +
      "</p>" +
      (g === 0
        ? '<div class="robot-board" id="robot"></div>'
        : g === 2
          ? '<label class="field">Số lượt lặp<input id="loops" type="number" min="1" max="8" value="' +
            loops +
            '"></label>'
          : "") +
      '<div class="options">' +
      vocab
        .map(
          (v, i) =>
            '<button class="option cmd" data-c="' + i + '">' + v + "</button>",
        )
        .join("") +
      '</div><div class="sequence" id="cmds"></div><div class="actions"><button class="secondary" id="pop">Bỏ thẻ cuối</button>' +
      (g === 1
        ? '<button class="primary play" data-event="0">🚩 Bấm cờ</button><button class="primary play" data-event="1">👆 Chạm nhân vật</button>'
        : '<button class="primary play">Chạy thử →</button>') +
      '</div><p class="feedback" id="result" role="status"></p>' +
      (g === 0
        ? '<div class="actions" id="trace-tools" hidden><button class="secondary" id="prev-move">← Lệnh trước</button><button class="secondary" id="next-move">Lệnh sau →</button></div><p id="trace-position" role="status"></p>'
        : "");
    const list = $("#cmds"),
      result = $("#result");
    function board(pos) {
      if (g !== 0) return;
      const grid = $("#robot");
      for (let i = 0; i < 9; i++) {
        let cell = grid.children[i];
        if (!cell) {
          cell = document.createElement("button");
          cell.type = "button";
          cell.dataset.pos = i;
          cell.onclick = () => {
            target = i;
            updated();
          };
          grid.append(cell);
        }
        cell.setAttribute("aria-label", "Đặt gấu ở hàng " + (Math.floor(i / 3) + 1) + ", cột " + (i % 3 + 1) +
          (i === pos ? ". Robot đang ở đây." : ""));
        cell.setAttribute("aria-pressed", String(i === target));
        cell.textContent = (i === pos ? "🤖" : "") + (i === target ? "🧸" : "") || "·";
      }
    }
    let cursor = 0;
    function showMove(index) {
      const { path, blocked } = robotRoute();
      const last = path.length - 1 + Number(blocked);
      cursor = Math.min(last, Math.max(0, index));
      const pos = path[Math.min(cursor, path.length - 1)];
      board(pos);
      $("#trace-tools").hidden = false;
      $("#prev-move").disabled = cursor === 0;
      $("#next-move").disabled = cursor === last;
      const label = cursor
        ? "Lệnh " + cursor + " · " + vocab[commands[cursor - 1]]
        : "Xuất phát";
      $("#trace-position").textContent =
        label +
        " · hàng " +
        (Math.floor(pos / 3) + 1) +
        ", cột " +
        ((pos % 3) + 1) +
        (cursor === path.length
          ? ". Lệnh đi ra ngoài lưới, robot dừng tại đây."
          : ".");
    }
    if (g === 0) {
      $("#prev-move").onclick = () => showMove(cursor - 1);
      $("#next-move").onclick = () => showMove(cursor + 1);
    }
    function display(msg = "") {
      list.textContent =
        commands.map((i) => vocab[i]).join(" → ") || "Chưa ghép thẻ";
      $("#pop").disabled = !commands.length;
      $$(".cmd", area).forEach((b) => (b.disabled = commands.length >= 24));
      result.textContent = msg;
      if (g === 0 && msg && commands.length) showMove(commands.length);
      else {
        board(6);
        if (g === 0) {
          $("#trace-tools").hidden = true;
          $("#trace-position").textContent = "";
        }
      }
    }
    function updated() {
      publish("");
      display();
    }
    $$(".cmd", area).forEach(
      (b) =>
        (b.onclick = () => {
          if (commands.length < 24) commands.push(+b.dataset.c);
          updated();
        }),
    );
    if ($("#loops"))
      $("#loops").onchange = (e) => {
        loops = Math.max(1, Math.min(8, Number.parseInt(e.target.value) || 1));
        e.target.value = loops;
        updated();
      };
    $("#pop").onclick = () => {
      commands.pop();
      updated();
    };
    $$(".play", area).forEach(
      (b) =>
        (b.onclick = () => {
          if (!commands.length) {
            result.textContent = "Em hãy chọn ít nhất một thẻ.";
            return;
          }
          let msg = "";
          if (g === 0) {
            const { path, blocked } = robotRoute(),
              pos = path[path.length - 1];
            msg = blocked
              ? "Có bước ra ngoài lưới."
              : pos === target
                ? "Robot đã gặp gấu!"
                : "Robot chưa đến ô có gấu.";
            showMove(commands.length);
          } else if (g === 1) {
            let trigger = -1,
              output = [];
            commands.forEach((i) => {
              if (i < 2) trigger = i;
              else if (trigger === +b.dataset.event) output.push(vocab[i]);
            });
            msg = output.length
              ? output.join(" → ")
              : "Chưa có hành động cho sự kiện này.";
          } else
            msg =
              Array.from({ length: loops }, () =>
                commands.map((i) => vocab[i]).join(" "),
              ).join(" • ") +
              " · " +
              commands.length * loops +
              " phách";
          result.textContent = msg;
          publish(msg);
        }),
    );
    display(state?.result || "");
  }
  refresh();
}
function notebook(g, c) {
  const works = c.lessons
    .map((l, i) => ({ l, n: i + 1, r: record(g, i + 1) }))
    .filter((x) => x.r.open || hasWork(x.r))
    .sort((a, b) => (b.r.updated || 0) - (a.r.updated || 0));
  main.innerHTML =
    '<div class="titlebar"><h1>Sổ tay của em</h1>' +
    gradeControl(g) +
    '</div><p class="sub">' +
    names[g] +
    " · " +
    progress(g).done +
    ' / 35 tiết hoàn thành</p>' + QuickPractice.reminder(g,c) + StageExams.notebook(g, c) +
    '<div class="lesson-list" style="margin-top:18px">' +
    (works.length
      ? works
          .map(
            ({ l, n, r }) =>
              '<a class="lesson-link notebook-item" href="' +
              url(g, n) +
              '"><span class="lesson-no">' +
              pad(n) +
              "</span><div><strong>" +
              esc(l.title) +
              '</strong><p class="small">' +
              (n > 25
                ? r.done
                  ? "Đã lưu sản phẩm"
                  : "Đồ án đang làm"
                : (r.done ? "Đã làm đúng" : "Đang học") +
                  (r.attempts ? " · " + r.attempts + " lần kiểm tra" : "")) +
              (r.grid && /[1-6]/.test(r.grid) ? " · Có hình vẽ" : "") +
              (r.experiment ? " · Có thực nghiệm" : "") +
              "</p>" +
              (r.reflection?.trim()
                ? "<p><strong>Em rút ra</strong> " +
                  esc(r.reflection.slice(0, 120)) +
                  (r.reflection.length > 120 ? "…" : "") +
                  "</p>"
                : "") +
              (r.note
                ? "<p>" +
                  esc(r.note.slice(0, 120)) +
                  (r.note.length > 120 ? "…" : "") +
                  "</p>"
                : "") +
              '</div><span class="arrow" aria-hidden="true">→</span></a>',
          )
          .join("")
      : '<section class="empty"><h3>Em chưa mở tiết học nào</h3><p>Những tiết em đã mở, kết quả và sản phẩm em lưu sẽ xuất hiện ở đây.</p><div class="actions">' +
        link(url(g), "Vào lớp học", "primary") +
        "</div></section>") +
    "</div>";
  gradeEvents(true);
  QuickPractice.bindReminder(g,c);
}
function changeProfile(id) {
  active = id;
  K12Family.switchSubject("science", id);
  save("active", id);
  dialog.close();
  if (location.hash !== url(gradeDefault()))
    location.hash = url(gradeDefault());
  else render();
}
function profileDialog() {
  dialog.innerHTML =
    '<div class="row"><h2 id="profile-title">Bạn nào đang học?</h2><button class="secondary" id="close" aria-label="Đóng">×</button></div><p class="notice">Mỗi bạn có một sổ tay riêng trên trình duyệt này. Có thể dùng biệt danh.</p><div class="profile-list"></div>' +
    '<form class="profile-form"><label class="field">Tạo hồ sơ mới<input maxlength="32" required name="nickname" placeholder="Biệt danh của em" autocomplete="off"></label><p class="feedback wrong" id="name-msg" role="status"></p><div class="actions"><button class="primary">Tạo và vào học</button></div></form>' +
    '<button class="quiet danger" id="reset">Đặt lại tiến trình của ' +
    esc(learner(active)?.name) +
    '</button><div id="confirm-reset"></div>';
  $("#close").onclick = () => dialog.close();
  people().forEach((p) => {
    const b = document.createElement("button");
    b.className = "secondary";
    b.textContent = K12Family.display("science",p).name + (p.id === active ? " · Đang học" : "");
    b.onclick = () => changeProfile(p.id);
    $(".profile-list", dialog).append(b);
  });
  $("form", dialog).onsubmit = (e) => {
    e.preventDefault();
    const name = e.target.nickname.value.trim(),
      all = people();
    if (
      !name ||
      all.some(
        (p) => p.name.toLocaleLowerCase("vi") === name.toLocaleLowerCase("vi"),
      )
    ) {
      $("#name-msg").textContent =
        "Hãy chọn một biệt danh khác để phân biệt hai hồ sơ.";
      return;
    }
    const id =
      "p-" +
      Date.now().toString(36) +
      "-" +
      Math.random().toString(36).slice(2, 7);
    save("people", [...all, { id, name }]);
    save("prefs." + id, {grade:gradeDefault(), recent:{}});
    changeProfile(id);
  };
  $("#reset").onclick = () => {
    $("#confirm-reset").innerHTML =
      '<p>Tất cả bài làm, hình vẽ, bài thi đang làm và lịch sử điểm của hồ sơ này trên thiết bị sẽ bị xóa. Em có muốn tiếp tục?</p><div class="actions"><button class="secondary" id="cancel-reset">Giữ bài làm</button><button class="secondary danger" id="yes-reset">Xóa tiến trình</button></div>';
    $("#cancel-reset").focus();
    $("#cancel-reset").onclick = () => {
      $("#confirm-reset").textContent = "";
      $("#reset").focus();
    };
    $("#yes-reset").onclick = () => {
      const belongsToProfile = key =>
        key.startsWith("lesson." + active + ".") || key.startsWith("exam." + active + ".") || key === prefsKey();
      try {
        for (const k of Object.keys(localStorage)) {
          if (k.startsWith(prefix) && belongsToProfile(k.slice(prefix.length)))
            localStorage.removeItem(k);
        }
      } catch {
        $("#storage-error").hidden = false;
      }
      for (const k of memory.keys())
        if (belongsToProfile(k)) memory.delete(k);
      changeProfile(active);
    };
  };
  if (!dialog.open) dialog.showModal();
}
let renderId = 0;
async function render() {
  const token = ++renderId,
    current = location.hash.slice(1);
  stopReading();
  const m = /^lop\/(\d{1,2})(?:\/(chu-de|tiet|kiem-tra)\/(\d{1,2}))?$/.exec(current);
  const book = /^so-tay(?:\/(\d{1,2}))?$/.exec(current);
  let g = m ? +m[1] : book?.[1] !== undefined ? +book[1] : gradeDefault();
  if (!names[g]) g = gradeDefault();
  const n = m?.[3] ? +m[3] : 0;
  const child = learner(active);
  $("#who").textContent = child?.name || "Bạn học";
  $("#profile-open .avatar").textContent = child?.avatar || "☺";
  $("#home-link").href = url(g);
  $("#book-link").href = "#so-tay/" + g;
  for (const [sel, isCurrent] of [
    ["#book-link", !!book],
    ["#home-link", !book],
  ]) {
    if (isCurrent) $(sel).setAttribute("aria-current", "page");
    else $(sel).removeAttribute("aria-current");
  }
  const isLesson = m?.[2] === "tiet" && n >= 1 && n <= 35;
  const isExam = m?.[2] === "kiem-tra" && n >= 1 && n <= 6;
  try {
    const c = await loadGrade(g);
    if (token !== renderId) return;
    refreshOutline = null;
    remember(g, isLesson ? n : 0);
    document.title =
      (book
        ? "Sổ tay"
        : isLesson
          ? "Tiết " + n + " · " + c.lessons[n - 1].title
          : isExam ? "Kiểm tra · " + c.modules[n - 1] : c.title) + " · Pixel Lab";
    if (book) notebook(g, c);
    else if (isLesson) lesson(g, n, c);
    else if (isExam) StageExams.open(g, n, c);
    else if (m?.[2] === "chu-de" && n >= 1 && n <= 6) topic(g, n, c);
    else dashboard(g, c);
  } catch (error) {
    if (token !== renderId) return;
    console.error(error);
    main.innerHTML =
      '<div class="empty"><h2>Chưa mở được lớp</h2><p>Hãy thử tải lại dữ liệu bài học.</p><button id="retry" class="secondary">Thử lại</button></div>';
    $("#retry").onclick = render;
  }
  window.scrollTo(0, 0);
  if (token > 1) main.focus({ preventScroll: true });
}
$("#profile-open").onclick = profileDialog;
$(".skip").onclick = (e) => {
  e.preventDefault();
  main.focus();
};
window.addEventListener("hashchange", render);
window.addEventListener("pageshow", e => {
  const family = K12Family.subjectId("science");
  if (e.persisted && family && family !== active) location.reload();
});
window.addEventListener("storage", (e) => {
  if (dialog.open || !e.key) return;
  if ((e.key === prefix + prefsKey() && e.newValue === null) ||
      e.key === prefix + $(".exam-screen")?.dataset.examKey) render();
});
void render();
