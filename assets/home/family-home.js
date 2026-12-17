"use strict";

(() => {
  const el = id => document.getElementById(id);
  const enLink = document.querySelector("a.course.english"), csLink = document.querySelector("a.course.computing");
  const defaultEn = enLink.href, defaultCs = csLink.href;
  const aiLink = document.querySelector("a.course.ai"), defaultAi = aiLink.href;
  const message = el("family-message"), report = el("family-summary"), dialog = el("family-dialog");
  const gradeName = g => g ? "Lớp " + g : "Mẫu giáo";
  const clipUrls = [];
  let db, pending, view = 0;
  function text(parent, tag, value) {
    const node = document.createElement(tag);
    node.textContent = value; parent.append(node); return node;
  }
  function notice(error) {
    message.textContent = error instanceof Error ? error.message : String(error);
  }
  function options(select, entries) {
    select.replaceChildren(...entries.map(([value,name]) => new Option(name,value)));
  }
  function clearAudio() {
    for (const url of clipUrls.splice(0)) URL.revokeObjectURL(url);
  }
  function clearPreview() {
    el("import-error").textContent = "";
    pending = null; el("family-import").value = "";
    el("family-preview").hidden = true;
  }
  function showTutorMap(child,en) {
    const levels=[...new Set([en.cursor[0],...Object.keys(en.tutor || {}).map(Number)])].filter(TutorPlan.enabled);
    if (!levels.length) return;
    const label=g=>g===0 ? "Mẫu giáo lớn" : gradeName(g);
    text(report,"h4","Bản đồ năng lực Tiếng Anh · 28 ngày"+(levels.length===1 ? " · "+label(levels[0]) : ""));
    const host=document.createElement("div");
    const draw=g=>{
      const state=en.tutor?.[g] || TutorPlan.empty();
      const next=TutorPlan.recommend(en,g,state,lessons[g].length).i;
      TutorMap.render(host,g,state,{next,
        href:key=>defaultEn+"?ho-so="+encodeURIComponent(child.id)+"#ban-do-"+g+"-"+key});
    };
    if (levels.length>1) {
      const select=text(text(report,"label","Khối lớp · "),"select","");
      select.className="tm-select";
      options(select,levels.map(g=>[g,label(g)]));
      select.onchange=()=>draw(+select.value);
    }
    report.append(host);
    draw(levels[0]);
  }
  function practiceMetrics() {
    const total = {viewed:0,started:0,answered:0,correct:0};
    for (const person of K12Family.people()) {
      const exams = Object.entries(K12Family.records(person.id,["exam"])).filter(([key]) => key.startsWith("exam."));
      const practices = exams.flatMap(([,exam]) => exam.history.map(a => a.practice)).filter(Boolean);
      if (practices.some(p => p.seen)) total.viewed++;
      if (practices.some(p => p.started)) total.started++;
      // Count each pupil's first follow-up, even after retaking the exam.
      const first = practices.map(p => p.recall).filter(Boolean).sort((a,b) => a.at-b.at)[0];
      if (first) { total.answered++; if (first.correct) total.correct++; }
    }
    if (!total.viewed) return;
    const details = document.createElement("details");
    text(details,"summary","Kết quả luyện lại trên thiết bị này");
    text(details,"p",total.started + "/" + total.viewed + " hồ sơ bắt đầu luyện sau khi xem kết quả. " +
      (total.answered ? total.correct + "/" + total.answered + " hồ sơ làm đúng câu ôn buổi sau ở lượt đầu." : "Chưa có lượt trả lời câu ôn buổi sau."));
    report.append(details);
  }
  function showWeek(child, en, records) {
    const end = Date.now(), start = new Date(end);
    start.setHours(0,0,0,0); start.setDate(start.getDate()-6);
    const inWeek = t => Number.isFinite(t) && t >= start.getTime() && t <= end;
    const label = t => new Date(t).toLocaleDateString("vi-VN",{day:"numeric",month:"numeric"});
    text(report,"h3","Tuần học của " + child.name + " · " + label(start) + " – " + label(end));
    const runs = Object.entries(en.history).flatMap(([key,list]) => list.filter(r => inWeek(r.time)).map(run => ({key,run})))
      .sort((a,b) => b.run.time-a.run.time);
    const drafts = Object.entries(en.drafts).filter(([,d]) => inWeek(d.updated));
    const unique = new Set([...runs.map(row => row.key),...drafts.map(([key]) => key)]);
    const entries = Object.entries(records);
    const lessonsSeen = entries.filter(([k,r]) => k.startsWith("lesson.") && (inWeek(r.updated) || r.studyDays?.some(inWeek)));
    const achieved = lessonsSeen.filter(([,r]) => inWeek(r.achieved));
    const allExams = entries.filter(([k]) => k.startsWith("exam.")).flatMap(([key,r]) => r.history.map(a => ({key,a})));
    const exams = allExams.filter(row => inWeek(row.a.finished)).sort((a,b) => b.a.finished-a.a.finished);
    const practice = allExams.map(row=>row.a.practice).filter(Boolean);
    const recalls = practice.filter(p => inWeek(p.recall?.at));
    const drilled = practice.filter(p => inWeek(p.finished));
    const lessonName = key => { const [g,i] = key.split("-"); return lessons[g][i][0]; };
    const ai = Object.values(K12Family.aiRecords(child.id));
    const aiSeen = ai.filter(r => inWeek(r.opened) || inWeek(r.done));
    const tutorWeeks = Object.entries(en.tutor || {}).map(([grade,state]) =>
      ({grade, week:TutorPlan.report(state), due:TutorPlan.due(state).length, pending:TutorPlan.pending(state).length}))
      .filter(row => row.week.days || row.week.devices || row.pending);
    if (!tutorWeeks.length && !unique.size && !lessonsSeen.length && !exams.length && !recalls.length && !drilled.length && !aiSeen.length) {
      text(report,"p","Trong 7 ngày này bé chưa có hoạt động được ghi nhận.");
    } else {
      text(report,"h4","Bé đã học gì?");
      text(report,"p","Tiếng Anh · " + unique.size + " bài, " + runs.length + " lượt hoàn thành" +
        (drafts.length ? ", " + drafts.length + " bài đang luyện" : "") +
        (runs.length ? ". Lần hoàn thành gần nhất là “" + lessonName(runs[0].key) + "”." : "."));
      text(report,"p","Khoa học máy tính · " + lessonsSeen.length + " tiết đã mở, " + exams.length + " lượt thi, " +
        drilled.length + " lượt luyện lại và " + recalls.length + " lượt ôn buổi sau.");
      const finishedAi = aiSeen.filter(r => inWeek(r.done));
      text(report,"p","Sử dụng AI · " + aiSeen.filter(r => inWeek(r.opened)).length + " bài đã mở, " +
        finishedAi.length + " bài tự xác nhận hoàn thành trong tuần.");
      text(report,"h4","Bé đã làm được gì?");
      const evidence = [];
      for (const {grade,week,due,pending} of tutorWeeks) {
        const labels = {use:"vận dụng",ask:"đặt câu hỏi",verify:"kiểm tra lời Cú",transfer:"đề mới sau 48 giờ",
          dialogue:"hội thoại dài",question:"hỏi trong hội thoại",mission:"các bước nhiệm vụ"};
        const skills = week.stats.filter(row=>row.total && labels[row.kind])
          .map(row=>labels[row.kind]+" "+row.solo+"/"+row.total).join(", ");
        const {self,adult,ai,local=0} = week.sources;
        const totalHelp = week.aids.reduce((sum,n)=>sum+n,0);
        text(report,"p","Gia sư Tiếng Anh " + (grade === "0" ? "mẫu giáo lớn" : "lớp " + grade) + " · " + week.days + " ngày luyện riêng. " +
          (skills ? "Số lượt tự làm theo kỹ năng gồm " + skills + ". " : "") +
          (self+adult+ai+local ? "Phần nói có " + self + " lượt tự đánh giá, " + adult + " lượt người lớn xác nhận, " +
            ai + " lượt AI nhận xét chữ và " + local + " lượt khớp mẫu trên máy. " : "") +
          (totalHelp ? "Đã dùng gợi ý trong " + totalHelp + " lượt. " : "") +
          (week.devices ? "Có " + week.devices + " lần gián đoạn do thiết bị. " : "") +
          (week.unheard ? "Đã bỏ qua "+week.unheard+" lượt chưa phát tiếng. " : "") +
          (week.seen ? "Đã tách "+week.seen+" bước nhiệm vụ đã xem. " : "") +
          (week.repeated ? "Đã tách " + week.repeated + " lượt làm lại đề hẹn. " : "") +
          (pending ? "Có " + pending + " bài đến hẹn. Mời bé thử trước khi ôn. " : "") +
          (due ? "Có " + due + " cụm từ đến lịch ôn. " : "") +
          (week.focus ? "Ở bài " + (week.focusLesson+1) + ", gia đình có thể cùng con tập thêm. " + TutorPlan.advice(week.focus,+grade) :
            "Mở mục Tiến bộ trong góc gia sư để xem từng kỹ năng."));
      }
      if (runs.length) {
        const aloud = runs.filter(({run}) => run.mode === "aloud").length;
        const recorded = runs.filter(({run}) => run.mode === "record").length;
        const adult = runs.filter(({run}) => run.mode === "adult").length;
        const written = runs.filter(({run}) => run.aiReview).length;
        evidence.push("Tiếng Anh: " + aloud + " lượt tự xác nhận đã nói, " + recorded + " lượt có thu âm, " +
          adult + " lượt người lớn xác nhận. AI đã góp ý phần viết ở " + written + " lượt.");
      }
      const hasWriting = r => r.practiceNote?.trim() || Object.values(r.draft || {}).some(s => s.trim());
      const unfinishedAi = aiSeen.filter(r => !r.done);
      if (unfinishedAi.length) {
        const passed = unfinishedAi.filter(r => r.passed).length;
        const drafts = unfinishedAi.filter(hasWriting).length;
        evidence.push("Trong " + unfinishedAi.length + " bài AI đang học, " + passed +
          " bài đã chọn đúng đáp án và " + drafts + " bài có bản viết trên máy.");
      }
      if (finishedAi.length) {
        const withWork = finishedAi.filter(hasWriting).length;
        evidence.push("Trong " + finishedAi.length + " bài AI đã xác nhận hoàn thành, " + withWork + " bài hiện có bài viết hoặc bản nháp trên máy. Học sinh tự xác nhận phần thực hành.");
      }
      const first = runs.find(row => row.run.mode !== "adult" && row.run.attempts === 1);
      if (first) evidence.push("Bé chọn đúng ngay lần đầu ở bài “" + lessonName(first.key) + "”.");
      const projects = achieved.filter(([key]) => Number(key.split(".")[2]) > 25).length;
      if (achieved.length > projects) evidence.push("Pixel Lab ghi nhận trả lời đúng bài kiểm tra nhanh ở " + (achieved.length - projects) + " tiết.");
      if (projects) evidence.push("Học sinh đã lưu và tự xác nhận sản phẩm ở " + projects + " tiết đồ án Pixel Lab.");
      if (exams.length) {
        const {a,key} = exams[0];
        const skill = a.items.find((q,i) => a.correct[i])?.skill;
        evidence.push("Lần thi gần nhất (" + gradeName(+key.split(".")[1]) + ", giai đoạn " + key.split(".")[2] +
          ") đạt " + a.score + "/10." + (skill ? " Bé làm đúng câu về “" + skill + "”." : ""));
      }
      const recalled = allExams.filter(({a}) => a.practice?.recall?.correct && inWeek(a.practice.recall.at))
        .sort((left,right) => right.a.practice.recall.at - left.a.practice.recall.at)[0];
      if (recalled) {
        const {a,key} = recalled, p = a.practice;
        const lesson = p.lessons[Math.max(0,p.answers.findIndex(answer => !answer.correct))];
        const skill = a.items.find(item => item.lesson === lesson)?.skill;
        evidence.push("Buổi ôn sau, bé đã tự làm đúng câu mới về “" + skill + "” (" + gradeName(+key.split(".")[1]) + ").");
      }
      text(report,"p",evidence.join(" ") || "Gia đình có thể mở bài làm đã lưu và cùng bé thử lại một câu.");
      text(report,"h4","Buổi tới nên luyện gì?");
      const lastExam = exams[0]?.a;
      const missed = lastExam?.items.find((q,i) => !lastExam.correct[i]);
      const again = runs.find(row => row.run.rating === "again" || row.run.attempts > 1);
      text(report,"p",missed ? "Thử một câu khác về “" + missed.skill + "” trong Pixel Lab." :
        again ? "Nghe lại “" + lessonName(again.key) + "” rồi để bé tự chọn và nói lại một lần." :
        "Mời bé chọn một bài vừa học và giải thích cho người lớn cách làm.");
      const recorded = runs.filter(row => row.run.saved);
      const pairKey = recorded.find(row => recorded.filter(x => x.key === row.key).length >= 2)?.key;
      const clips = pairKey ? recorded.filter(row => row.key === pairKey).slice(0,2).reverse() : recorded.slice(0,1);
      if (clips.length) {
        const button = text(report,"button",clips.length === 2 ? "Nghe hai bản thu cùng bài" : "Nghe bản thu trong tuần");
        button.type = "button";
        button.onclick = async () => {
          button.disabled = true;
          try {
            const blobs = await Promise.all(clips.map(({key,run}) => K12Family.get(db,"audio",child.english + "/" + key + "/" + run.id)));
            if (!button.isConnected) return;
            clips.forEach(({key,run},i) => {
              if (!blobs[i]) return;
              const desc = lessonName(key) + " · " + new Date(run.time).toLocaleString("vi-VN");
              text(report,"p",desc);
              const audio = document.createElement("audio"); audio.controls = true;
              audio.setAttribute("aria-label",desc); audio.src = URL.createObjectURL(blobs[i]); clipUrls.push(audio.src); report.append(audio);
            });
          } catch (e) { notice(e); button.disabled = false; }
        };
      }
    }
    showTutorMap(child,en);
    practiceMetrics();
  }
  async function refresh() {
    const token = ++view, child = K12Family.selected(), directory = K12Family.directory();
    clearAudio(); report.replaceChildren();
    el("family-sharing").replaceChildren();
    window.K12Analytics?.select(child?.english);
    const select = el("family-select");
    options(select,[["","Chọn hồ sơ"],...directory.map(p => [p.id,p.avatar + " " + p.name])]);
    select.value = child?.id || "";
    el("family-bar").hidden = false;
    el("family-tutor").hidden = true;
    el("family-export").hidden = el("audio-option").hidden = !child;
    enLink.href = defaultEn; csLink.href = defaultCs; aiLink.href = defaultAi;
    el("ai-enter").textContent = "Vào học →";
    el("en-enter").textContent = el("cs-enter").textContent = "Vào học →";
    if (!child) {
      text(report,"p","Chọn hoặc liên kết hồ sơ của bé để xem tuần học và sao lưu tiến trình.");
      return;
    }
    const en = await K12Family.get(db,"profiles",child.english);
    if (view !== token) return;
    if (!en) throw Error("Chưa tìm thấy dữ liệu Tiếng Anh của hồ sơ này.");
    const records = K12Family.records(child.science), g = records.prefs?.grade ?? 1;
    const lastAi = Object.entries(K12Family.aiRecords(child.id)).sort((a,b) => b[1].opened-a[1].opened)[0];
    aiLink.search = "?ho-so=" + encodeURIComponent(child.id);
    if (lastAi?.[0].startsWith("workshop.")) {
      const id = lastAi[0].slice("workshop.".length);
      const resume = !lastAi[1].done && Object.hasOwn(aiWorkshops,id);
      aiLink.hash = resume ? "#ngoai-khoa/" + id : "#ngoai-khoa";
      el("ai-enter").textContent = resume ? "Học tiếp · " + aiWorkshops[id].tool + " →" : "Chọn chuyên đề ngoại khóa →";
    } else {
      const [aiGrade, unit] = lastAi ? lastAi[0].split(".").map(Number) : [g,1];
      aiLink.hash = "#lop/" + aiGrade + (lastAi && !lastAi[1].done ? "/bai/" + unit : "");
      el("ai-enter").textContent = (lastAi ? "Học tiếp · " : "Bắt đầu · ") + gradeName(aiGrade) + " →";
    }
    const recent = records.prefs?.recent?.[g];
    const draft = Object.entries(records).find(([k,r]) => k.startsWith("exam." + g + ".") && r.draft);
    const [level,i] = en.cursor;
    if (TutorPlan.enabled(level)) {
      const tutor = el("family-tutor");
      tutor.href = defaultEn + "?ho-so=" + encodeURIComponent(child.id) + "#gia-su";
      tutor.hidden = false;
    }
    const started = Object.keys(en.history).length || Object.keys(en.drafts).length;
    enLink.search = csLink.search = "?ho-so=" + encodeURIComponent(child.id);
    enLink.hash = "#hoc-tiep";
    el("en-enter").textContent = (started ? "Học tiếp · " : "Bắt đầu · ") + lessons[level][i][0] + " →";
    const review = PracticeProgress.next(Object.entries(records),g);
    if (draft) {
      csLink.hash = "#lop/" + g + "/kiem-tra/" + draft[0].split(".")[2];
      el("cs-enter").textContent = "Làm tiếp bài kiểm tra →";
    } else if (review) {
      csLink.hash = "#lop/" + review.grade;
      el("cs-enter").textContent = (review.recall ? "Câu ôn hôm nay · " : "Tiếp tục luyện lại · ") + gradeName(review.grade) + " →";
    } else {
      let next = recent || 1;
      if (recent && records["lesson." + g + "." + recent]?.done) {
        for (let offset=1;offset<35;offset++) {
          const n = (recent+offset-1)%35+1;
          if (!records["lesson."+g+"."+n]?.done) { next=n; break; }
        }
      }
      csLink.hash = "#lop/" + g + "/tiet/" + next;
      el("cs-enter").textContent = (recent ? "Học tiếp tiết " : "Bắt đầu tiết ") + next + " →";
    }
    if (el("family-tools").open) {
      window.K12Analytics?.mount(el("family-sharing"),child.english);
      showWeek(child,en,records);
    }
  }
  async function openForm() {
    const linked = K12Family.directory(), english = await K12Family.get(db,"profiles");
    el("family-form").reset(); el("family-grade").value="1"; el("family-form-error").textContent = "";
    el("english-grade-note").hidden=true;
    const available = (rows,subject) => rows.filter(p => !linked.some(child => child[subject] === p.id));
    const fill = (node, rows, subject) => options(el(node),[["","Bắt đầu hồ sơ mới"],...available(rows,subject).map((p,i) =>
      [p.id,p.name + " · " + (subject === "english" ? gradeName(p.cursor[0]) : gradeName(K12Family.records(p.id).prefs?.grade ?? 1)) + " · #" + (i+1)])]);
    fill("existing-english",english,"english"); fill("existing-science",K12Family.people(),"science");
    dialog.showModal(); el("family-name").focus();
  }
  async function boot() {
    db = await K12Family.connect(() => notice("Hãy đóng thẻ English Studio cũ rồi mở lại trang chủ."));
    db.onversionchange = () => db.close();
    await K12Family.migrateLegacy(db,lessons);
    options(el("family-avatar"),K12Family.avatars.map((s,i)=>[s,s+" "+["Gấu","Cáo","Thỏ","Gấu trúc","Hổ","Cá voi"][i]]));
    options(el("family-grade"),Array.from({length:13},(_,g)=>[g,gradeName(g)]));
    el("family-grade").value="1";
    el("family-grade").onchange = () => {
      el("english-grade-note").hidden = +el("family-grade").value < lessons.length;
    };
    el("family-new").onclick = () => openForm().catch(notice);
    el("family-close").onclick = () => dialog.close();
    el("family-select").onchange = e => { K12Family.choose(e.target.value); clearPreview(); message.textContent=""; refresh().catch(notice); };
    el("family-form").onsubmit = async e => {
      e.preventDefault();
      const save = e.submitter || el("family-form").querySelector("button[type=submit]");
      if (save.disabled) return;
      const name = el("family-name").value.trim();
      if (!name) { el("family-form-error").textContent = "Nhập tên hoặc biệt danh của bé."; return; }
      save.disabled=true;
      try {
        await K12Family.add(db,{name,avatar:el("family-avatar").value,grade:+el("family-grade").value,
          englishId:el("existing-english").value,scienceId:el("existing-science").value});
        dialog.close(); clearPreview(); await refresh(); notice("Đã chọn hồ sơ của " + name + ".");
      } catch (err) { el("family-form-error").textContent=err.message; }
      finally { save.disabled=false; }
    };
    el("family-export").onclick = async e => {
      const child = K12Family.selected(), button=e.currentTarget;
      if (!child || button.disabled) return; button.disabled=true;
      try {
        const data = await FamilyBackup.create(db,child,el("include-recordings").checked);
        const href = URL.createObjectURL(new Blob([JSON.stringify(data)],{type:"application/json"}));
        const a = document.createElement("a"); a.href=href; a.download="VNEST-"+child.name+"-"+new Date().toISOString().slice(0,10)+".json";
        document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(href),30000);
        notice("Đã tạo bản sao của " + child.name + " · " + FamilyBackup.counts(data));
      } catch (err) { notice(err); } finally { button.disabled=false; }
    };
    el("family-import").onchange = async e => {
      const file = e.target.files[0]; pending=null; el("family-preview").hidden=true;
      el("import-error").textContent = "";
      if (!file) return;
      try {
        const parsed = FamilyBackup.parse(await file.text());
        if (el("family-import").files[0] !== file) return;
        pending = parsed;
        el("preview-text").textContent = "Hồ sơ " + parsed.data.name + " · " + FamilyBackup.counts(parsed.data);
        el("family-preview").hidden=false; message.textContent="";
      } catch (err) { if (el("family-import").files[0] === file) el("import-error").textContent = err.message; }
    };
    el("restore-cancel").onclick = clearPreview;
    el("family-restore").onclick = async e => {
      const prepared = pending, button=e.currentTarget;
      if (!prepared || button.disabled) return; button.disabled=true;
      try {
        const {data,audio}=prepared;
        let name = data.name, i=1;
        const used = new Set(K12Family.directory().map(p => p.name));
        while (used.has(name)) name = data.name.slice(0,24) + " (bản " + (++i) + ")";
        await K12Family.add(db,{name,avatar:data.avatar,grade:data.english.grade,backup:data,audio});
        clearPreview(); await refresh(); notice("Đã khôi phục vào hồ sơ " + name + ".");
      } catch (err) { notice(err); } finally { button.disabled=false; }
    };
    await refresh();
  }
  window.addEventListener("pageshow",e=>{ if (db && e.persisted) refresh().catch(notice); });
  window.addEventListener("storage",e=>{ if (db && ([K12Family.directoryKey,K12Family.selectionKey].includes(e.key) ||
    e.key?.startsWith(K12Family.aiPrefix(K12Family.selected()?.id)))) refresh().catch(notice); });
  el("family-tools").addEventListener("toggle",()=>{ if (db && el("family-tools").open) refresh().catch(notice); });
  boot().catch(() => notice("Chưa mở được kho hồ sơ. Hãy kiểm tra quyền lưu dữ liệu của trình duyệt."));
})();
