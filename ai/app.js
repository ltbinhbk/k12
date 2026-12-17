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
  const canRead = !!(window.speechSynthesis && window.SpeechSynthesisUtterance);
  function readAloud(text) {
    speechSynthesis.cancel();
    // Read the objects children count, but skip decorative icons next to labels.
    const spoken = text.replace(/✏️/gu,"bút chì,").replace(/🍎/gu,"quả táo,")
      .replace(/\d\uFE0F?\u20E3|\p{Extended_Pictographic}\uFE0F?/gu,"")
      .replace(/,(?=[,.])|(?<=[.?!])\./g,"").replace(/\s+/g," ").trim();
    const voice = new SpeechSynthesisUtterance(spoken);
    voice.lang = "vi-VN";
    voice.rate = 0.85;
    voice.onerror = event => {
      if (!["canceled","interrupted"].includes(event.error))
        byId("read-status").textContent = "Máy chưa phát được tiếng Việt. Người lớn có thể đọc cùng con.";
    };
    byId("read-status").textContent = "";
    speechSynthesis.speak(voice);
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
  else owner.append("Học thử · Tải lại hoặc đóng trang sẽ mất bài làm. ", link("Chọn hồ sơ để lưu", "../index.html#mon-hoc"));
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
    if (!persist || !navigator.locks) return Promise.resolve(write());
    // An immediate reload can discard queued lock requests. Flush pending edits
    // in order on pagehide, and avoid replaying them when returning from cache.
    let pending = true;
    function commit() {
      if (!pending) return records[key];
      pending = false;
      window.removeEventListener("pagehide", commit);
      return write();
    }
    window.addEventListener("pagehide", commit);
    return navigator.locks.request(prefix + key, commit);
  }

  function overview(g, course) {
    const panel = node("div", "", "unit");
    const title = node("h2", course.theme); title.id = "view-title";
    const items = [...course.lessons, course.project];
    const keys = items.map((_, i) => g + "." + (i+1));
    const complete = keys.filter(key => records[key]?.done).length;
    panel.append(node("p", gradeName(g), "kicker"), title, node("p", course.goal));
    if (g <= 2) panel.append(node("p","Con có thể nghe người lớn đọc, chỉ vào hình hoặc nói câu trả lời.","directions"));
    panel.append(node("p", complete + "/" + items.length + " bài đã hoàn thành · " + course.lessons.length + " bài tình huống và 1 dự án", "progress"));
    if (complete) panel.append(node("p", g <= 2 ? "Con đã tự đánh dấu bài làm xong. Con kể lại cho người lớn nghe nhé." :
      "Dấu “Đã xong” ghi nhận em tự xác nhận phần thực hành. Em có thể mở lại bài để xem và sửa.", "directions"));
    if (g <= 2 && canRead) {
      panel.append(button("Nghe tên các bài", () => readAloud(
        [course.goal, ...items.map((item,i) => (item === course.project ? "Dự án" : "Bài " + (i+1)) + ". " + item.title)].join(". ")
      )));
    }
    const plan = node("ol", "", "plan");
    items.forEach((item, i) => {
      const n = i+1, rec = records[g+"."+n], row = node("li"), a = link("",route(g,n));
      a.append(node("strong", (item === course.project ? "Dự án · " : "Bài " + n + " · ") + item.title),
        node("span", rec?.done ? "✓ Đã xong" : rec ? "Học tiếp →" : "Vào bài →", "progress"));
      row.append(a); plan.append(row);
    });
    panel.append(plan);
    addReset(panel, gradeName(g), keys);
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
    guide.append(node("h3","Dữ liệu mẫu"),node("p",item.material,"material"));
    if (item.file) {
      const [label,href] = item.file, download = link(label,href,"ai-button");
      download.download = "";
      if (href.endsWith(".png")) {
        const img = node("img","","sample-chart"); img.src = href; img.alt = "Biểu đồ số cây. Các giá trị được ghi trong phần Dữ liệu mẫu.";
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
    const tools = node("details","","tool-instructions");
    item.steps.forEach(step => steps.append(node("li",step)));
    tools.append(node("summary","Thử trên " + item.tool + " · Điều kiện và cách làm"),
      node("p",item.access,"directions"),steps);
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
      tools.append(node("h3",item.promptTitle || "Lời nhờ mẫu"),prompt,controls);
    }
    const access = node("details"), sources = node("div","","references");
    access.append(node("summary","Mở công cụ và xem hướng dẫn chính thức"));
    for (const [label,href] of [["Mở " + item.tool,item.site],...item.sources]) {
      const a = link(label,href);
      a.target = "_blank"; a.rel = "noopener noreferrer"; sources.append(a);
    }
    access.append(sources); tools.append(access);
    guide.append(node("p","Em có thể làm ngay trên K12 hoặc trên giấy. " + item.preparation,"directions"),
      tools,node("h3","Tình huống trên K12"),node("p",item.sample));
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

  function lessonOutline(key) {
    if (key.startsWith("workshop.")) {
      const items = Object.entries(aiWorkshops).map(([id, item]) => ({
        title: item.title,
        href: workshopRoute + "/" + id,
        current: key === "workshop." + id,
        completed: () => records["workshop." + id]?.done,
      }));
      return K12UI.outline(view, "Ngoại khóa AI", [{ name: "Chuyên đề", items }], "chuyên đề");
    }
    const g = Number(key.split(".")[0]);
    const course = aiCourse[g];
    const items = [...course.lessons, course.project].map((lesson, i) => ({
      title: lesson.title,
      href: route(g, i + 1),
      current: key === g + "." + (i + 1),
      completed: () => records[g + "." + (i + 1)]?.done,
    }));
    return K12UI.outline(view, gradeName(g) + " · AI", [{ name: course.theme, items }]);
  }

  function lessonView({key,item,section,backTitle,backHref,nextTitle,nextHref,shift,young,isProject}) {
    const help = aiPractice[key];
    const learner = young ? "Con" : "Em";
    document.body.classList.add("in-lesson");
    const panel = node("article", "", "unit"), title = node("h2", item.title); title.id = "view-title";
    const info = node("p", "", "feedback"); info.setAttribute("role","status");
    const actions = node("div","","card-actions");
    const record = () => records[key] || {};
    view.append(link("← " + backTitle,backHref,"back"),panel);
    panel.append(node("p",section,"kicker"), title);
    const steps = node("div", "", "ai-steps");
    steps.setAttribute("role", "group");
    steps.setAttribute("aria-label", "Tiến trình bài học");
    const labels = isProject ? ["Tự kiểm", "Xác nhận", "Đã xong"] :
      help.replyFirst ? ["Lời nhắn", "Kiểm tra", "Đã xong"] : ["Chọn đáp án", "Thực hành", "Đã xong"];
    labels.forEach((label, i) => {
      const step = node("span", label);
      step.prepend(node("b", String(i + 1)));
      steps.append(step);
    });
    panel.append(steps);
    const split = !isProject && !item.tool && !help.replyFirst;
    const scenario = split ? node("section", "", "scenario") : panel;
    const exercise = split ? node("aside", "", "exercise") : panel;
    if (split) {
      const columns = node("div", "", "ai-activity");
      columns.append(scenario, exercise);
      panel.append(columns);
    }
    scenario.append(node("p",isProject ? item.brief : item.idea));
    if (aiPracticeMaterials[key]) scenario.append(node("p",aiPracticeMaterials[key],"material"));
    if (young) {
      panel.classList.add("young");
      scenario.append(node("p","Con có thể chỉ tay hoặc nói. Người lớn đọc cùng con.","directions"));
    }
    if (item.tool) panel.append(workshopGuide(item));
    const walkthrough = K12Stage.button(K12Course.compare("ai", item.title, young,
      aiStageExamples[key], item.task || item.brief, help.check), () => {
      if (canRead) speechSynthesis.cancel();
      panel.querySelector("audio")?.pause();
    });
    if (!help.replyFirst) panel.append(walkthrough);
    const starting = node("details","","task-guide");
    starting.append(node("summary",young ? "Cùng làm thử" : "Gợi ý cách bắt đầu"),node("p",help.start));
    if (young && canRead)
      starting.append(button("Nghe cách làm", () => readAloud([item.task, help.start, help.check].filter(Boolean).join(" "))));
    const check = node("p",help.check,"self-check");
    check.prepend(node("strong","Tự kiểm · "));
    let retry = false;
    const ready = r => isProject ? item.steps.every((_,i) => r.checks & (1 << i)) : r.passed && !retry;
    const remaining = node("p","","remaining");
    remaining.setAttribute("role","status");
    const finish = button(isProject ? "Hoàn thành dự án" : learner + " đã làm phần thực hành", async () => {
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
      if (help.replyFirst) field.textContent = "Lời nhắn của em · có thể nói hoặc viết trên giấy";
      note = node("textarea"); note.rows = 3; note.maxLength = 4000;
      note.value = record().practiceNote || "";
      const saved = node("small");
      saved.setAttribute("role","status");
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
    const completion = isProject ? learner + " đã tự kiểm tra cả ba việc trong dự án." :
      learner + " đã chọn đúng và tự xác nhận đã làm phần thực hành. " +
      (young ? "Con thử kể lại cách làm nhé." : "Em hãy dùng câu hỏi tự kiểm để xem lại bài làm.");
    const extra = extraPractice(help.extra, {listen: young && canRead ? readAloud : null});
    let reveal, review;
    function refresh() {
      const r = record();
      const started = help.replyFirst ? r.passed || reveal?.hidden : ready(r);
      const active = r.done ? 2 : started ? 1 : 0;
      Array.from(steps.children).forEach((step, i) => {
        if (i === active) step.setAttribute("aria-current", "step");
        else step.removeAttribute("aria-current");
        step.firstChild.textContent = i < active ? "✓" : String(i + 1);
      });
      refreshOutline();
      finish.hidden = !!r.done;
      finish.disabled = !ready(r);
      next.hidden = !r.done;
      if (reveal) {
        if (r.passed) reveal.hidden = true;
        review.hidden = !reveal.hidden;
        check.hidden = !ready(r);
        actions.hidden = remaining.hidden = extra.hidden = review.hidden;
      }
      boxes.forEach((box,i) => { box.checked = !!(r.checks & (1 << i)); box.disabled = !!r.done; });
      remaining.textContent = r.done ? "" : isProject
        ? "Đã tự kiểm " + boxes.filter(box => box.checked).length + "/" + boxes.length + " việc."
        : ready(r) ? (help.replyFirst ? "Đọc lại lời nhắn và sửa nếu còn thiếu ý. Sau đó, em tự xác nhận bên dưới." :
          learner + " làm xong phần thực hành rồi bấm xác nhận bên dưới nhé.")
          : help.replyFirst ? "Chọn một cách kiểm tra tin của bạn." : learner + " chọn câu trả lời rồi làm phần thực hành nhé.";
      worksheet?.sync();
      if (note && !saving && note.value !== (r.practiceNote || "")) note.value = r.practiceNote || "";
    }
    if (isProject) {
      panel.append(node("p",help.hint,"directions"));
      if (young && canRead) panel.append(button("Nghe nhiệm vụ", () =>
        readAloud([item.brief,help.hint,...item.steps].join(" "))));
      const checks = node("fieldset","","checks"); checks.append(node("legend",young ? "Con đánh dấu từng việc đã làm nhé." : "Tự kiểm sản phẩm · đánh dấu từng việc em đã làm"));
      item.steps.forEach((step, i) => {
        const label = node("label"), input = node("input"); input.type = "checkbox"; boxes.push(input);
        input.onchange = async () => {
          const checked = input.checked, bit = 1 << i;
          await update(key, r => r.done ? r : {...r,checks:checked ? (r.checks || 0) | bit : (r.checks || 0) & ~bit});
          refresh();
        };
        label.append(input,step); checks.append(label);
      });
      panel.append(starting,checks,practice,check,info);
    } else {
      const question = node("h3",item.question), choices = node("div","","choices");
      question.id = "question"; choices.setAttribute("role","group"); choices.setAttribute("aria-labelledby","question");
      let misses = 0;
      item.options.forEach((_,i) => {
        const index = (i + shift) % item.options.length;
        const answer = button(item.options[index], async () => {
          if (canRead) speechSynthesis.cancel();
          for (const el of choices.children) el.setAttribute("aria-pressed", String(el === answer));
          retry = index !== 0;
          if (index === 0) {
            await update(key, r => ({...r,passed:true}));
            if (!retry) info.textContent = "Đúng rồi. " + item.reason;
          } else {
            misses++;
            info.textContent = learner + " thử lại nhé. " + (misses === 1 ? help.hint : item.reason);
            // Queue behind any pending correct choice. Completed work keeps its original result.
            void update(key, r => {
              if (r.done) return r;
              const { passed, ...draft } = r;
              return draft;
            });
          }
          choices.dataset.result = retry ? "retry" : "right";
          refresh();
        },"answer");
        if (young && /^\p{Extended_Pictographic}/u.test(answer.textContent)) {
          const [icon, ...words] = answer.textContent.split(" ");
          answer.replaceChildren(node("span",icon,"picture-choice"), " " + words.join(" "));
        }
        answer.setAttribute("aria-pressed","false"); choices.append(answer);
      });
      const task = node("div","","task");
      task.append(node("h3",young ? "Đến lượt con" : "Đến lượt em"),node("p",item.task), starting);
      if (help.replyFirst) {
        review = node("div");
        question.tabIndex = -1;
        reveal = button("Em đã trả lời · Xem câu hỏi", () => {
          reveal.hidden = true;
          refresh();
          question.focus();
        });
        panel.append(task, practice, reveal, review);
        review.append(walkthrough);
      }
      const quiz = review || scenario;
      quiz.append(question);
      if (young && canRead) quiz.append(button("Nghe câu hỏi và các lựa chọn", () =>
        readAloud([item.idea, item.question, ...Array.from(choices.children, el => el.textContent),info.textContent].join(". "))));
      quiz.append(choices, info);
      if (!review) exercise.append(task, worksheet ? worksheet.section : practice);
      exercise.append(check);
    }
    if (record().done) info.textContent = completion;
    else if (record().passed) info.textContent = learner + " đã chọn đúng. " + item.reason;
    refreshOpenLesson = refresh;
    actions.append(finish,next);
    exercise.append(remaining,actions);
    panel.append(extra);
    const refreshOutline = lessonOutline(key);
    refresh();
    update(key, r => ({...r,opened:Date.now()}));
  }

  function render() {
    document.body.classList.remove("in-lesson");
    if (canRead) speechSynthesis.cancel();
    byId("read-status").textContent = "";
    const extra = /^#ngoai-khoa(?:\/([^/]*))?$/.exec(location.hash);
    byId("grade-field").hidden = !!extra;
    for (const [id,active] of [["grade-track",!extra],["workshop-track",!!extra]]) {
      if (active) byId(id).setAttribute("aria-current","page");
      else byId(id).removeAttribute("aria-current");
    }
    refreshOpenLesson = null;
    view.replaceChildren();
    if (extra) {
      byId("ai-home").href = workshopRoute;
      const id = extra[1], item = Object.hasOwn(aiWorkshops,id) && aiWorkshops[id];
      byId("grade-track").href = route(defaultGrade);
      byId("guide-link").href = "guide.html?lop=ngoai-khoa";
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
    byId("ai-home").href = route(g);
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
