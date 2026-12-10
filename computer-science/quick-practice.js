"use strict";

const QuickPractice = (() => {
  // Grade 1, “Thiết bị”. Each pair tests the same skill in two different situations.
  // The first option is correct; option order is shuffled for display.
  const pairs = {
    1: [
      ["Em muốn nhìn thấy bức tranh vừa vẽ trên máy. Em nhìn vào đâu?", "Màn hình", "Bàn phím", "Loa", "Màn hình cho em thấy nét vẽ và màu sắc."],
      ["Máy đang chiếu phim. Bộ phận nào cho em thấy các nhân vật?", "Màn hình", "Nút nguồn", "Micro", "Hình của các nhân vật hiện trên màn hình."]
    ],
    2: [
      ["Em bấm nút phát nhạc. Bộ phận nào phát tiếng hát cho cả lớp nghe?", "Loa", "Chuột", "Bàn phím", "Loa phát âm thanh sau khi em bấm nút."],
      ["Em chạm hình mèo và nghe tiếng meo meo. Tiếng kêu phát ra từ đâu?", "Loa", "Micro", "Camera", "Loa phát tiếng mèo. Micro thu tiếng từ bên ngoài."]
    ],
    3: [
      ["Em gõ chữ A rồi thấy chữ A trên màn hình. Việc nào gửi thông tin vào máy?", "Gõ phím A", "Nhìn chữ A", "Nghe máy phát tiếng", "Khi gõ phím, em đưa chữ A vào máy."],
      ["Em nói vào micro. Máy phát lại giọng em. Đâu là đầu ra của máy?", "Tiếng máy phát lại", "Lời em nói vào micro", "Cú bấm nút thu", "Đầu ra là tiếng máy phát cho em nghe."]
    ],
    4: [
      ["Em vừa vẽ một ngôi nhà. Trước khi đóng bài, em chọn gì để mai vẽ tiếp?", "Lưu tranh", "Mở trang trắng", "Giảm âm lượng", "Lưu tranh giúp em giữ được ngôi nhà đã vẽ."],
      ["Em thêm một trang vào truyện đang viết. Em làm gì để lần sau thấy cả trang mới?", "Lưu lại truyện", "Đóng ngay cửa sổ", "Tắt loa", "Lưu lại giúp máy giữ thay đổi em vừa làm."]
    ],
    5: [
      ["Em muốn sửa bức tranh Cá Vàng đã lưu. Em làm gì?", "Mở tranh Cá Vàng trong danh sách", "Tạo tranh mới", "Mở một bài hát", "Chọn đúng tên trong danh sách để dùng lại bức tranh cũ."],
      ["Hôm qua em đã lưu hai truyện Gấu và Mèo. Làm sao kể tiếp truyện Gấu?", "Mở danh sách và chọn truyện Gấu", "Chọn truyện Mèo", "Tạo truyện mới tên Gấu", "Mở đúng truyện đã lưu sẽ hiện lại các trang cũ."]
    ]
  };
  const supports = (g,u) => g === 1 && u === 1;
  const due = p => !!p?.finished && !p.recall && new Date().setHours(0,0,0,0) > p.finished;
  function skills(attempt) {
    const missed = attempt.items.filter((item,i) => !attempt.correct[i] && pairs[item.lesson]);
    return [...new Set(missed.map(q => q.lesson))].slice(0,2);
  }
  function reminder(g) {
    if (g !== 1) return "";
    const history = read("exam." + active + ".1.1", null)?.history || [];
    const item = history.find(r => due(r.practice)) || history.find(r => r.practice?.started && !r.practice.finished);
    if (!item) return "";
    return '<section class="panel practice-reminder"><h2>' + (due(item.practice) ? "Câu ôn hôm nay" : "Tiếp tục luyện lại") +
      '</h2><div data-practice-reminder="' + esc(item.id) + '"></div></section>';
  }
  function bindReminder(g, c) {
    const host = $("[data-practice-reminder]");
    if (!host) return;
    const key = "exam." + active + ".1.1";
    const attempt = read(key,null)?.history.find(r => r.id === host.dataset.practiceReminder);
    if (attempt) mount(host,c,attempt,key);
  }
  function mount(host, c, attempt, key) {
    const target = skills(attempt);
    if (!target.length) return;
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
    function draw(p) {
      const moveFocus = host.contains(document.activeElement);
      host.replaceChildren();
      const title = paragraph(host.hasAttribute("data-practice-reminder") ? "Chủ đề Thiết bị" : "Luyện lại 3 phút", "h3");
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
      if (p.finished) {
        const last = p.answers.length - 1;
        paragraph((p.answers[last].correct ? "Đúng rồi! " : "Em xem nhé. ") + pairs[p.lessons[last]][0][4]);
        paragraph("Lần luyện đầu em làm đúng " + p.answers.filter(a => a.correct).length + "/" + p.lessons.length + " câu.");
        if (p.recall) {
          paragraph((p.recall.correct ? "Buổi sau em đã tự làm đúng. " : "Cùng xem lại nhé. ") + pairs[recallLesson][1][4]);
          if (!p.recall.correct) host.insertAdjacentHTML("beforeend",link(url(1,recallLesson),"Ôn lại tiết " + recallLesson));
          return;
        }
        if (!due(p)) { paragraph("Từ ngày mai, em mở Lớp học để thử một câu mới."); return; }
      }
      const recall = !!p.finished;
      const index = p.answers.length;
      const n = recall ? recallLesson : p.lessons[index];
      if (!recall && index) {
        const prev = p.answers[index-1];
        paragraph((prev.correct ? "Đúng rồi! " : "Em xem nhé. ") + pairs[p.lessons[index-1]][0][4]);
      }
      const q = pairs[n][recall ? 1 : 0];
      paragraph((recall ? "Câu ôn buổi sau" : "Câu " + (index+1) + "/" + p.lessons.length) + " · " + c.lessons[n-1].title,"strong");
      paragraph(q[0]);
      if ("speechSynthesis" in window) button("Nghe đề", () => readQuestion([q[0],...q.slice(1,4)].join(". ")), "quiet");
      const order = shuffle(3,(p.started % 2147483647) + n + Number(recall));
      for (const j of order) button(q[j+1], () => edit(state => {
        const answer = {correct: j === 0, at: Date.now(), choice: j};
        if (recall) {
          if (!due(state)) return false;
          state.recall = answer;
        } else {
          if (state.finished || state.answers.length !== index) return false;
          state.answers.push(answer);
          if (state.answers.length === state.lessons.length) state.finished = answer.at;
        }
        return true;
      }), "option");
    }
    if (attempt.practice) draw(attempt.practice);
    else void edit(() => false);
  }
  return {supports, mount, reminder, bindReminder};
})();
