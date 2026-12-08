"use strict";

(() => {
  const byId = id => document.getElementById(id);
  const scene = byId("scene");
  const steps = byId("steps");
  const audio = byId("sample-audio");
  const feedback = byId("feedback");
  const extras = byId("extras");
  const nextAction = byId("next-action");
  const modeButtons = document.querySelectorAll("[data-mode]");
  const courses = {
    english: {
      title: "Túi đi học",
      labels: ["Nghe", "Chọn hình", "Nói lại"],
      headings: ["Nghe lời nhắn", "Em nghe thấy đồ vật nào?", "Đến lượt em nói"],
      instructions: [
        "Nhấn nghe và để ý tên đồ vật trong câu tiếng Anh.",
        "Chạm vào đồ vật mà câu tiếng Anh nhắc tới. Em có thể nghe lại trước khi chọn.",
        "Đúng rồi! “Book” là quyển sách. Em hãy chỉ vào sách và nói “book”."
      ],
      start: "Chọn hình", enter: "Vào English Studio", href: "english/index.html"
    },
    computing: {
      title: "Robot tìm bạn gấu",
      labels: ["Quan sát", "Ra lệnh", "Đến đích"],
      headings: ["Tìm robot và gấu", "Robot cần đi hướng nào?", "Robot đã gặp gấu!"],
      instructions: [
        "Robot đứng giữa bảng ô vuông. Bạn gấu đang đợi ở ô ngay bên phải robot.",
        "Mỗi lệnh đi một ô từ vị trí ban đầu. Em chọn mũi tên để robot đến chỗ gấu.",
        "Lệnh sang phải đưa robot tới đúng ô có gấu. Em đã dự đoán được kết quả của một lệnh."
      ],
      start: "Thử ra lệnh", enter: "Vào Pixel Lab", href: "computer-science/index.html"
    }
  };
  const objects = [
    { image: "pencil", label: "Bút chì" },
    { image: "book-open", label: "Quyển sách" },
    { image: "schoolbag", label: "Ba lô" }
  ];
  const directions = [
    { label: "↑ Lên", end: 1, movement: "lên trên" },
    { label: "→ Phải", end: 5, movement: "sang phải" },
    { label: "↓ Xuống", end: 7, movement: "xuống dưới" },
    { label: "← Trái", end: 3, movement: "sang trái" }
  ];
  let mode = "english";
  let step = 0;
  let reached = 0;
  let soundRequest = 0;

  function button(label, className, press) {
    const control = document.createElement("button");
    control.type = "button";
    control.className = className;
    control.textContent = label;
    control.addEventListener("click", press);
    return control;
  }

  function picture(file) {
    const img = document.createElement("img");
    img.src = "assets/home/" + file + ".png";
    img.alt = "";
    img.width = 300;
    img.height = 240;
    return img;
  }

  function drawObjects() {
    const list = document.createElement("div");
    list.className = "objects";
    for (const item of objects) {
      const label = document.createElement("span");
      label.textContent = item.label;
      const tile = step === 1
        ? button("", "object", () => {
          if (item.image === "book-open") {
            goTo(2);
          } else {
            list.querySelector(".missed")?.classList.remove("missed");
            tile.classList.add("missed");
            feedback.textContent = "Đó là " + item.label.toLocaleLowerCase("vi") + ". Em hãy nghe lại rồi chọn hình khác nhé.";
          }
        })
        : document.createElement("div");
      tile.className = "object";
      if (step === 2 && item.image === "book-open") tile.classList.add("selected");
      tile.append(picture(item.image), label);
      list.append(tile);
    }
    scene.replaceChildren(list);
  }

  function drawBoard(position) {
    const board = document.createElement("div");
    board.className = "board";
    board.setAttribute("role", "img");
    const row = Math.floor(position / 3) + 1;
    const column = position % 3 + 1;
    board.setAttribute("aria-label", "Lưới 3 hàng, 3 cột. Robot ở hàng " + row + ", cột " + column + ". Gấu ở hàng 2, cột 3.");
    for (let i = 0; i < 9; i++) {
      const cell = document.createElement("div");
      cell.className = "cell";
      if (i === position) cell.append(picture("robot"));
      if (i === 5) cell.append(picture("bear"));
      board.append(cell);
    }
    scene.replaceChildren(board);
  }

  function soundTools() {
    const play = button("Nghe câu mẫu", "sound", async () => {
      const request = ++soundRequest;
      audio.currentTime = 0;
      try {
        await audio.play();
        if (request === soundRequest) play.textContent = "Nghe lại";
      } catch {
        if (request === soundRequest) {
          transcript.open = true;
          feedback.textContent = "Chưa phát được âm thanh. Em có thể đọc câu mẫu bên trên.";
        }
      }
    });
    const transcript = document.createElement("details");
    transcript.className = "transcript";
    const summary = document.createElement("summary");
    summary.textContent = "Xem lời thoại";
    const line = document.createElement("p");
    line.lang = "en";
    line.textContent = "Find the book.";
    transcript.append(summary, line);
    extras.append(play, transcript);
  }

  function commandTools() {
    const controls = document.createElement("div");
    controls.className = "commands";
    for (const direction of directions) {
      controls.append(button(direction.label, "direction", () => {
        if (direction.end === 5) {
          goTo(2);
        } else {
          drawBoard(direction.end);
          feedback.textContent = "Robot đã đi " + direction.movement + ". Hãy thử một lệnh khác từ ô giữa.";
        }
      }));
    }
    extras.append(controls);
  }

  function render() {
    soundRequest++;
    audio.pause();
    const course = courses[mode];
    byId("demo-title").textContent = course.title;
    byId("counter").textContent = "Bước " + (step + 1) + " / 3";
    byId("step-title").textContent = course.headings[step];
    byId("instruction").textContent = course.instructions[step];
    feedback.textContent = "";
    extras.replaceChildren();
    nextAction.replaceChildren();
    steps.replaceChildren();
    course.labels.forEach((label, index) => {
      const li = document.createElement("li");
      const link = button("", "", () => goTo(index));
      const number = document.createElement("span");
      number.className = "num";
      number.textContent = String(index + 1);
      link.append(number, " " + label);
      link.disabled = index > reached;
      if (step === index) link.setAttribute("aria-current", "step");
      li.append(link);
      steps.append(li);
    });
    for (const control of modeButtons) {
      control.setAttribute("aria-pressed", String(control.dataset.mode === mode));
    }
    if (mode === "english") {
      drawObjects();
      soundTools();
    } else {
      drawBoard(step === 2 ? 5 : 4);
      if (step === 1) commandTools();
    }
    if (step === 0) {
      nextAction.append(button(course.start + " →", "primary", () => goTo(1)));
    } else if (step === 2) {
      const enter = document.createElement("a");
      enter.className = "primary";
      enter.href = course.href;
      enter.textContent = course.enter + " →";
      nextAction.append(enter);
    }
  }

  function goTo(index) {
    step = index;
    reached = Math.max(reached, step);
    render();
    if (step === 1 && mode === "english") scene.querySelector("button").focus();
    else byId("step-title").focus();
  }

  for (const control of modeButtons) {
    control.addEventListener("click", () => {
      if (control.dataset.mode === mode) return;
      mode = control.dataset.mode;
      step = reached = 0;
      render();
    });
  }
  byId("restart").addEventListener("click", () => {
    reached = 0;
    goTo(0);
  });
  const help = document.querySelector(".help");
  document.addEventListener("pointerdown", event => {
    if (help.open && !help.contains(event.target)) help.open = false;
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && help.open) {
      help.open = false;
      help.querySelector("summary").focus();
    }
  });

  render();
  byId("hoc-thu").hidden = false;
  byId("try-link").hidden = false;
})();
