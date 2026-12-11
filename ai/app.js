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
      const recent = Object.entries(records).filter(([key]) => !key.startsWith("workshop."))
        .sort((a,b) => b[1].opened-a[1].opened)[0];
      defaultGrade = recent ? Number(recent[0].split(".")[0]) : K12Family.records(child.science, []).prefs?.grade ?? 0;
      persist = true;
    }
  } catch { byId("storage-note").textContent = "Trình duyệt chưa mở được kho lưu. Em vẫn có thể học trong lượt này."; }
  const owner = byId("owner");
  if (child) owner.textContent = "Hồ sơ · " + child.name;
  else owner.append("Học thử: tiến trình trong lượt này sẽ mất khi tải lại hoặc đóng trang. ", link("Chọn hồ sơ để lưu trên máy", "../index.html#mon-hoc"));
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
    panel.append(node("p", complete + "/5 bài đã hoàn thành · 4 bài tình huống và 1 dự án", "progress"));
    const plan = node("ol", "", "plan");
    [...course.lessons,course.project].forEach((item, i) => {
      const n = i+1, rec = records[g+"."+n], row = node("li"), a = link("",route(g,n));
      a.append(node("strong", (n === 5 ? "Dự án · " : "Bài " + n + " · ") + item.title),
        node("span", rec?.done ? "✓ Đã xong" : rec ? "Học tiếp →" : "Vào bài →", "progress"));
      row.append(a); plan.append(row);
    });
    panel.append(plan);
    addReset(panel, gradeName(g), [1,2,3,4,5].map(n => g+"."+n));
    view.append(panel);
  }

  function addReset(panel, label, keys) {
    if (!keys.some(key => records[key])) return;
    panel.append(button("Đặt lại tiến trình AI · " + label, async () => {
      if (!confirm("Xóa tiến trình " + label + " trong môn Sử dụng AI của " + (child?.name || "lượt học thử") + "?")) return;
      await Promise.all(keys.map(key => update(key, () => null)));
      if (panel.isConnected) { render(); view.focus(); }
    }));
  }

  const workshopRoute = "#ngoai-khoa";
  function workshopOverview() {
    const panel = node("div","","unit"), title = node("h2","Ngoại khóa · Thực hành công cụ AI");
    title.id = "view-title";
    panel.append(title, node("p","Chọn việc em muốn thử. Mỗi chuyên đề có ví dụ để làm ngay tại đây và hướng dẫn thao tác trên công cụ thật. Trẻ nhỏ có thể cùng người lớn đọc mẫu và làm sản phẩm trên giấy."));
    const list = node("ul","","workshop-list"), keys = [];
    for (const [id,item] of Object.entries(aiWorkshops)) {
      const key = "workshop." + id, r = records[key]; keys.push(key);
      const row = node("li"), a = link("",workshopRoute + "/" + id);
      a.append(node("span",item.tool,"kicker"),node("strong",item.title),node("span",item.preparation,"directions"),
        node("span",r?.done ? "✓ Đã xong" : r ? "Học tiếp →" : "Vào chuyên đề →","progress"));
      row.append(a); list.append(row);
    }
    panel.append(node("p",keys.filter(k=>records[k]?.done).length + "/" + keys.length + " chuyên đề đã hoàn thành","progress"),list);
    addReset(panel,"Ngoại khóa",keys); view.append(panel);
  }

  function workshopGuide(item) {
    const guide = node("section","","workshop-guide"), steps = node("ol");
    guide.append(node("h3","Chuẩn bị"),node("p",item.access),node("p",item.material,"material"));
    if (item.file) {
      const [label,href] = item.file, download = link(label,href,"ai-button");
      download.download = "";
      if (href.endsWith(".png")) {
        const img = node("img","","sample-chart"); img.src = href; img.alt = "Biểu đồ số cây. Các giá trị được ghi trong phần Chuẩn bị.";
        img.width = 920; img.height = 620; guide.append(img);
      } else if (href.endsWith(".wav")) {
        const audio = node("audio");
        audio.controls = true;
        audio.preload = "none";
        audio.src = href;
        audio.setAttribute("aria-label","Nghe đoạn đọc mẫu");
        guide.append(audio);
      }
      guide.append(download);
    }
    item.steps.forEach(step => steps.append(node("li",step)));
    guide.append(node("h3","Thao tác trên " + item.tool),steps);
    if (item.prompt) {
      const prompt = node("blockquote",item.prompt), status = node("span");
      status.setAttribute("role","status");
      const copy = button(item.copyLabel || "Sao chép lời nhờ",async () => {
        try {
          await navigator.clipboard.writeText(item.prompt);
          status.textContent = "Đã sao chép.";
        } catch {
          const range = document.createRange(), selection = window.getSelection();
          range.selectNodeContents(prompt);
          selection.removeAllRanges(); selection.addRange(range);
          status.textContent = "Đã chọn văn bản. Em dùng lệnh Sao chép trên thiết bị.";
        }
      });
      const controls = node("div","","card-actions"); controls.append(copy,status);
      guide.append(node("h3",item.promptTitle || "Lời nhờ mẫu"),prompt,controls);
    }
    const access = node("details"), sources = node("div","","references");
    access.append(node("summary","Mở công cụ và xem hướng dẫn chính thức"));
    for (const [label,href] of [["Mở " + item.tool,item.site],...item.sources]) {
      const a = link(label,href);
      a.target = "_blank"; a.rel = "noopener noreferrer"; sources.append(a);
    }
    access.append(sources); guide.append(access,node("h3","Thử ngay trên K12"),node("p",item.sample));
    return guide;
  }

  function workshopWorksheet(spec, key) {
    const section = node("section","","worksheet");
    const editor = node("div","","worksheet-fields"), preview = node("div","","worksheet-preview");
    const inputs = new Map(), pending = new Map();
    const books = [
      {title:"Cá voi xanh",summary:"Sách tranh khám phá cuộc sống của cá voi trong đại dương."},
      {title:"Khu vườn nhỏ",summary:"Câu chuyện về một hạt giống nảy mầm trong vườn."}
    ];
    let screen = 0, book = books[0];
    const value = id => inputs.get(id).value.trim();
    const status = node("p","","worksheet-status");
    status.setAttribute("role","status");
    section.append(node("h3","Bàn thực hành trên K12"),editor,status,preview);

    function showScreen(index) {
      screen = index;
      draw();
      preview.querySelector("h4").focus();
    }
    function draw() {
      preview.replaceChildren();
      if (spec.kind === "article") {
        const body = value("body"), lead = value("lead");
        const count = [lead,body].join(" ").split(/\s+/u).filter(Boolean).length;
        preview.append(node("p","Báo trường · Ngày hội đổi sách","kicker"),node("h4",value("headline") || "Tiêu đề của em"),
          node("p",lead || "Đoạn dẫn sẽ hiện ở đây.","article-lead"),node("p",body,"article-body"),
          node("small","Đoạn dẫn và thân bài: " + count + " chữ (đếm theo khoảng trắng)."));
      } else if (spec.kind === "flow") {
        preview.append(node("h4","Ngày hội đổi sách"),node("p","Thư viện Mây · Thứ Bảy, 8–10 giờ"));
        const flow = node("ol","","exchange-flow");
        spec.fields.forEach(field => flow.append(node("li",value(field.id) || field.hint)));
        preview.append(flow);
      } else {
        const title = node("h4",["Tìm sách","Chi tiết sách","Hẹn đổi"][screen]);
        title.tabIndex = -1;
        preview.append(node("p","App đổi sách · Bản mẫu","kicker"),title);
        if (screen === 0) {
          for (const entry of books) {
            const row = node("div","","book-row"), label = value("details") || "Chọn";
            const open = button(label,() => { book = entry; showScreen(1); });
            open.setAttribute("aria-label",label + " · " + entry.title);
            row.append(node("strong",entry.title),open); preview.append(row);
          }
        } else {
          preview.append(node("strong",book.title));
          if (screen === 1) preview.append(node("p",book.summary),button(value("booking") || "Chọn",() => showScreen(2)));
          else preview.append(node("p","Phiếu hẹn mẫu · Thư viện Mây, thứ Bảy từ 8 đến 10 giờ. Mang sách sạch, đủ trang tới bàn Nhận sách để lấy phiếu đổi."));
          preview.append(button("Quay lại chọn sách",() => showScreen(0)));
        }
      }
    }
    function sync() {
      const draft = records[key]?.draft || {};
      let changed = false;
      for (const [id,input] of inputs) {
        const saved = draft[id] || "";
        if (!pending.has(id) && input.value !== saved) { input.value = saved; changed = true; }
      }
      if (changed) draw();
    }
    for (const field of spec.fields) {
      const label = node("label",field.label);
      const input = node(field.limit > 140 ? "textarea" : "input");
      input.maxLength = field.limit;
      input.placeholder = field.hint;
      if (input.tagName === "TEXTAREA") input.rows = field.id === "body" ? 6 : 3;
      input.value = records[key]?.draft?.[field.id] || "";
      inputs.set(field.id,input); label.append(input); editor.append(label);
      K12PhotoInput.attach(input);
      input.oninput = async () => {
        const text = input.value;
        const write = update(key,r => ({...r,draft:{...r.draft,[field.id]:text}}));
        pending.set(field.id,write);
        draw();
        await write;
        if (pending.get(field.id) === write) pending.delete(field.id);
        if (!pending.size) status.textContent = persist ? "Đã lưu bản nháp trong hồ sơ trên máy này." : "Bản nháp được giữ trong lượt học này.";
      };
    }
    draw();
    if (spec.kind !== "prototype") {
      section.append(button("In hoặc lưu PDF sản phẩm",() => {
        document.body.classList.add("print-worksheet");
        window.addEventListener("afterprint",() => document.body.classList.remove("print-worksheet"),{once:true});
        window.print();
      }));
    }
    return {section,sync};
  }

  function lessonView({key,item,section,backTitle,backHref,nextTitle,nextHref,shift,young,isProject}) {
    const panel = node("article", "", "unit"), title = node("h2", item.title); title.id = "view-title";
    const info = node("p", "", "feedback"); info.setAttribute("role","status");
    const actions = node("div","","card-actions");
    const record = () => records[key] || {};
    view.append(link("← " + backTitle,backHref,"back"),panel);
    panel.append(node("p",section,"kicker"), title,
      node("p",isProject ? item.brief : item.idea));
    if (young) panel.append(node("p","Người lớn đọc cùng bé.","directions"));
    if (item.tool) panel.append(workshopGuide(item));
    const ready = r => isProject ? r.checks === 7 : r.passed;
    const finish = button(isProject ? "Hoàn thành dự án" : "Em đã làm phần thực hành", async () => {
      await update(key, r => ready(r) && !r.done ? {...r,done:Date.now()} : r);
      refresh();
      if (record().done) info.textContent = completion;
    },"ai-button next");
    const next = link(nextTitle,nextHref,"ai-button");
    const boxes = [];
    const worksheet = item.worksheet && workshopWorksheet(item.worksheet,key);
    const practice = node("div","","practice-note");
    let note, saving;
    if (!worksheet) {
      const field = node("label",young ? "Con kể hoặc vẽ trên giấy. Người lớn có thể ghi hộ ở đây." : "Bài thực hành · viết tại đây hoặc làm trên giấy");
      note = node("textarea"); note.rows = 3; note.maxLength = 4000;
      note.value = record().practiceNote || "";
      const saved = node("small");
      saved.setAttribute("role","status");
      if (aiPracticeMaterials[key]) practice.append(node("p",aiPracticeMaterials[key],"material"));
      field.append(note); practice.append(field,saved);
      K12PhotoInput.attach(note);
      note.oninput = async () => {
        const value = note.value;
        const write = update(key,r => ({...r,practiceNote:value}));
        saving = write;
        await write;
        if (saving !== write) return;
        saving = null;
        saved.textContent = persist ? "Đã lưu trong hồ sơ trên máy này." : "Bản viết đang ở lượt học thử.";
      };
    }
    const completion = isProject ? "Em đã tự kiểm các tiêu chí và xác nhận đã làm dự án." :
      "Em đã trả lời đúng câu hỏi và tự xác nhận đã làm phần thực hành.";
    function refresh() {
      const r = record();
      finish.hidden = !!r.done;
      finish.disabled = !ready(r);
      next.hidden = !r.done;
      boxes.forEach((box,i) => { box.checked = !!(r.checks & (1 << i)); box.disabled = !!r.done; });
      worksheet?.sync();
      if (note && !saving && note.value !== (r.practiceNote || "")) note.value = r.practiceNote || "";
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
      panel.append(practice,checks,info);
    } else {
      const question = node("h3",item.question), choices = node("div","","choices");
      question.id = "question"; choices.setAttribute("role","group"); choices.setAttribute("aria-labelledby","question");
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
      panel.append(worksheet ? worksheet.section : practice);
    }
    if (record().done) info.textContent = completion;
    else if (record().passed) info.textContent = "Em đã trả lời đúng. Hãy làm tiếp phần thực hành.";
    refreshOpenLesson = refresh;
    actions.append(finish,next); panel.append(actions); refresh();
    update(key, r => ({...r,opened:Date.now()}));
  }

  function render() {
    const extra = /^#ngoai-khoa(?:\/([^/]*))?$/.exec(location.hash);
    byId("grade-field").hidden = !!extra;
    for (const [id,active] of [["grade-track",!extra],["workshop-track",!!extra]]) {
      if (active) byId(id).setAttribute("aria-current","page");
      else byId(id).removeAttribute("aria-current");
    }
    refreshOpenLesson = null;
    view.replaceChildren();
    if (extra) {
      const id = extra[1], item = Object.hasOwn(aiWorkshops,id) && aiWorkshops[id];
      byId("grade-track").href = route(defaultGrade);
      byId("guide-link").href = "guide.html";
      if (item) lessonView({key:"workshop."+id,item,section:"Ngoại khóa · " + item.tool,
        backTitle:"Tất cả chuyên đề",backHref:workshopRoute,nextTitle:"Chọn chuyên đề khác →",nextHref:workshopRoute,
        shift:(Object.keys(aiWorkshops).indexOf(id)+1)%3});
      else workshopOverview();
      document.title = byId("view-title").textContent + " · Ngoại khóa AI";
      return;
    }
    const match = /^#lop\/(\d{1,2})(?:\/bai\/([1-5]))?$/.exec(location.hash);
    const valid = match && Number(match[1]) < aiCourse.length;
    const g = valid ? Number(match[1]) : defaultGrade, n = valid && Number(match[2]);
    gradeSelect.value = g;
    defaultGrade = g;
    byId("grade-track").href = route(g);
    byId("guide-link").href = "guide.html?lop=" + g;
    if (n) {
      const course = aiCourse[g], isProject = n === 5;
      lessonView({key:g+"."+n,item:isProject ? course.project : course.lessons[n-1],isProject,young:g<=2,shift:(g+n)%3,
        section:gradeName(g) + " · " + (isProject ? "Dự án cuối khối" : "Bài " + n + " / 4"),
        backTitle:gradeName(g) + " · Danh sách bài",backHref:route(g),nextHref:isProject ? route(g) : route(g,n+1),
        nextTitle:isProject ? "Về danh sách bài →" : n === 4 ? "Sang dự án →" : "Sang bài " + (n+1) + " →"});
    }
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
