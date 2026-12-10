"use strict";

(() => {
  const byId = id => document.getElementById(id);
  const view = byId("workspace"), gradeSelect = byId("grade");
  let refreshOpenLesson;
  const gradeName = g => g === 0 ? "Mẫu giáo" : "Lớp " + g;
  const route = (g, n) => "#lop/" + g + (n ? "/bai/" + n : "");
  const node = (tag, value, css) => {
    const el = document.createElement(tag);
    if (value) el.textContent = value;
    if (css) el.className = css;
    return el;
  };
  const link = (label, href, css) => {
    const el = node("a", label, css); el.href = href; return el;
  };
  function button(label, action, css = "ai-button") {
    const el = node("button", label, css); el.type = "button"; el.onclick = action; return el;
  }

  let child, records = {}, persist = false, defaultGrade = 0;
  try {
    K12Family.enterSubject("id");
    child = K12Family.selected();
    if (child) {
      records = K12Family.aiRecords(child.id);
      const recent = Object.entries(records).sort((a,b) => b[1].opened-a[1].opened)[0];
      defaultGrade = recent ? Number(recent[0].split(".")[0]) : K12Family.records(child.science, []).prefs?.grade ?? 0;
      persist = true;
    }
  } catch { byId("storage-note").textContent = "Trình duyệt chưa mở được kho lưu. Em vẫn có thể học trong lượt này."; }
  const owner = byId("owner");
  if (child) owner.textContent = "Hồ sơ · " + child.name;
  else owner.append("Học thử trong thẻ này. ", link("Chọn hồ sơ để lưu tiến trình", "../index.html#mon-hoc"));
  aiCourse.forEach((_, g) => gradeSelect.add(new Option(gradeName(g), g)));
  gradeSelect.onchange = () => { location.hash = route(Number(gradeSelect.value)); };
  byId("skip").onclick = e => { e.preventDefault(); view.focus(); };

  function update(key, change) {
    const prefix = child && K12Family.aiPrefix(child.id);
    function write() {
      let state = records[key];
      if (persist) {
        try { state = JSON.parse(localStorage.getItem(prefix + key)); }
        catch { persist = false; }
      }
      const next = change(state || {opened:Date.now()});
      if (persist) {
        try {
          if (next) localStorage.setItem(prefix + key, JSON.stringify(next));
          else localStorage.removeItem(prefix + key);
        } catch { persist = false; }
      }
      if (child && !persist) byId("storage-note").textContent = "Chưa lưu được thay đổi trên thiết bị. Tiến trình mới chỉ có trong thẻ này.";
      if (next) records[key] = next;
      else delete records[key];
      return next;
    }
    return persist && navigator.locks ? navigator.locks.request(prefix + key, write) : Promise.resolve(write());
  }

  function overview(g, course) {
    const panel = node("div", "", "unit");
    const title = node("h2", course.theme); title.id = "view-title";
    const complete = [1,2,3,4,5].filter(n => records[g+"."+n]?.done).length;
    panel.append(node("p", gradeName(g), "kicker"), title, node("p", course.goal));
    if (g <= 2) panel.append(node("p","Người lớn đọc tình huống và lựa chọn cho bé. Bé có thể chỉ tay, trả lời miệng hoặc đóng vai.","directions"));
    panel.append(node("p", complete + "/5 bài đã hoàn thành", "progress"));
    const plan = node("ol", "", "plan");
    [...course.lessons,course.project].forEach((item, i) => {
      const n = i+1, rec = records[g+"."+n], row = node("li"), a = link("",route(g,n));
      a.append(node("strong", (n === 5 ? "Dự án · " : "Bài " + n + " · ") + item.title),
        node("span", rec?.done ? "✓ Đã xong" : rec ? "Học tiếp →" : "Vào bài →", "progress"));
      row.append(a); plan.append(row);
    });
    panel.append(plan);
    if (Object.keys(records).some(key => key.startsWith(g+"."))) {
      panel.append(button("Đặt lại tiến trình AI · " + gradeName(g), async () => {
        if (!confirm("Xóa tiến trình môn Sử dụng AI của " + (child?.name || "lượt học thử") + " ở khối " + gradeName(g) + "?")) return;
        await Promise.all([1,2,3,4,5].map(n => update(g+"."+n, () => null)));
        if (panel.isConnected) { render(); view.focus(); }
      }));
    }
    view.append(panel);
  }

  function lessonView(g, n, course) {
    const key = g+"."+n, isProject = n === 5, item = isProject ? course.project : course.lessons[n-1];
    const panel = node("article", "", "unit"), title = node("h2", item.title); title.id = "view-title";
    const info = node("p", "", "feedback"); info.setAttribute("role","status");
    const actions = node("div","","card-actions");
    const record = () => records[key] || {};
    view.append(link("← " + gradeName(g) + " · Danh sách bài",route(g),"back"),panel);
    panel.append(node("p",gradeName(g) + " · " + (isProject ? "Dự án cuối khối" : "Bài " + n + " / 4"),"kicker"), title,
      node("p",isProject ? item.brief : item.idea));
    if (g <= 2) panel.append(node("p","Người lớn đọc cùng bé.","directions"));
    const ready = r => isProject ? r.checks === 7 : r.passed;
    const finish = button(isProject ? "Hoàn thành dự án" : "Em đã làm phần thực hành", async () => {
      await update(key, r => ready(r) && !r.done ? {...r,done:Date.now()} : r);
      refresh();
      if (record().done) info.textContent = "Đã hoàn thành " + (isProject ? "dự án." : "bài học.");
    },"ai-button next");
    const next = link(isProject ? "Về danh sách bài →" : n === 4 ? "Sang dự án →" : "Sang bài " + (n+1) + " →",isProject ? route(g) : route(g,n+1),"ai-button");
    const boxes = [];
    function refresh() {
      const r = record();
      finish.hidden = !!r.done;
      finish.disabled = !ready(r);
      next.hidden = !r.done;
      boxes.forEach((box,i) => { box.checked = !!(r.checks & (1 << i)); box.disabled = !!r.done; });
    }
    if (isProject) {
      const checks = node("fieldset","","checks"); checks.append(node("legend","Tự kiểm sản phẩm · đánh dấu từng việc em đã làm"));
      item.steps.forEach((step, i) => {
        const label = node("label"), input = node("input"); input.type = "checkbox"; boxes.push(input);
        input.onchange = async () => {
          const checked = input.checked, bit = 1 << i;
          await update(key, r => r.done ? r : {...r,checks:checked ? (r.checks || 0) | bit : (r.checks || 0) & ~bit});
          refresh();
        };
        label.append(input,step); checks.append(label);
      });
      panel.append(checks,info);
    } else {
      const question = node("h3",item.question), choices = node("div","","choices");
      question.id = "question"; choices.setAttribute("role","group"); choices.setAttribute("aria-labelledby","question");
      const shift = (g+n) % 3;
      [0,1,2].forEach(i => {
        const index = (i + shift) % 3;
        const answer = button(item.options[index], async () => {
          for (const el of choices.children) el.setAttribute("aria-pressed", String(el === answer));
          if (index === 0) {
            await update(key, r => ({...r,passed:true}));
            refresh(); info.textContent = "Đúng rồi. " + item.reason;
          } else {
            info.textContent = "Em thử chọn lại nhé. " + item.reason;
          }
        },"answer");
        answer.setAttribute("aria-pressed","false"); choices.append(answer);
      });
      const task = node("div","","task");
      task.append(node("h3","Đến lượt em"),node("p",item.task));
      panel.append(question, choices, info, task);
    }
    if (record().done) info.textContent = "Em đã hoàn thành " + (isProject ? "dự án." : "bài học.");
    else if (record().passed) info.textContent = "Em đã trả lời đúng. Hãy làm tiếp phần thực hành.";
    refreshOpenLesson = refresh;
    actions.append(finish,next); panel.append(actions); refresh();
    update(key, r => ({...r,opened:Date.now()}));
  }

  function render() {
    const match = /^#lop\/(\d{1,2})(?:\/bai\/([1-5]))?$/.exec(location.hash);
    const valid = match && Number(match[1]) < aiCourse.length;
    const g = valid ? Number(match[1]) : defaultGrade, n = valid && Number(match[2]);
    gradeSelect.value = g;
    byId("guide-link").href = "guide.html?lop=" + g;
    refreshOpenLesson = null;
    view.replaceChildren();
    if (n) lessonView(g,n,aiCourse[g]);
    else overview(g,aiCourse[g]);
    document.title = byId("view-title").textContent + " · " + gradeName(g) + " · Sử dụng AI";
  }
  window.addEventListener("hashchange", () => { render(); view.focus(); });
  window.addEventListener("pageshow", e => { if (e.persisted && persist) { records = K12Family.aiRecords(child.id); render(); } });
  window.addEventListener("storage", e => {
    if (!persist || !e.key?.startsWith(K12Family.aiPrefix(child.id))) return;
    records = K12Family.aiRecords(child.id);
    if (refreshOpenLesson) refreshOpenLesson();
    else render();
  });
  render();
})();
