const devices = ["Trình duyệt", "Máy chủ", "Kho dữ liệu"];

export function createUI(host, steps, actions) {
  host.innerHTML = `
    <section class="request-panel" aria-label="Mô phỏng trao đổi với máy chủ">
      <div class="request-scene" tabindex="0" role="group"
           aria-label="Mô hình 3D. Dùng phím mũi tên để đổi chặng, phím cách để phát hoặc tạm dừng, R để phát lại.">
        <div class="request-times" title="Thời gian minh họa, tính bằng mili giây">
          ${["Gửi đi", "Xử lý", "Nhận về", "Tổng"].map(label => `<span>${label}<b></b></span>`).join("")}
        </div>
        <div class="request-model">
          <canvas role="img"></canvas>
          ${devices.map(label => `<span hidden>${label}</span>`).join("")}
          <span class="request-address" hidden></span>
          <p hidden></p>
        </div>
        <div class="request-controls">
          <button type="button" data-replay title="Phát lại (R)" aria-label="Phát lại">↺</button>
          <button type="button" data-pause title="Phát hoặc tạm dừng (phím cách)">Tạm dừng</button>
          <button type="button" data-expand title="Phóng to" aria-label="Phóng to">⛶</button>
        </div>
        <div class="request-legend"><span>Yêu cầu</span><span>Phản hồi</span></div>
      </div>
      <div class="request-track" role="group" aria-label="Chọn chặng mô phỏng">
        ${steps.map(({ label }, i) => `<button type="button"><b>${i + 1}</b>${label}</button>`).join("")}
      </div>
    </section>
    <section class="request-guide" aria-label="Giải thích chặng đang xem">
      <div aria-live="polite" aria-atomic="true">
        <span class="kicker"></span>
        <h2></h2>
        <p></p>
        <p class="request-hint"></p>
      </div>
      <label><input type="checkbox"> Mạng chậm</label>
      <div class="request-actions">
        <button type="button" data-prev>← Trước</button>
        <button type="button" data-next>Tiếp →</button>
      </div>
      <small>Thời gian minh họa · ms</small>
    </section>`;
  const find = selector => host.querySelector(selector);
  const canvas = find("canvas");
  const pins = [...host.querySelectorAll(".request-model span")];
  const metrics = host.querySelectorAll(".request-times b");
  const selectors = host.querySelectorAll(".request-track button");
  const expand = find("[data-expand]");
  const pause = find("[data-pause]");
  const replay = find("[data-replay]");
  const next = find("[data-next]");
  const previous = find("[data-prev]");
  const slow = find("input");
  const fallback = find(".request-model p");
  const scene = find(".request-scene");
  const dialog = document.createElement("dialog");
  dialog.className = "request-full";
  dialog.setAttribute("aria-label", "Mô phỏng toàn màn hình");
  host.append(dialog);
  function setExpanded(on) {
    expand.title = on ? "Thu nhỏ" : "Phóng to";
    expand.setAttribute("aria-label", expand.title);
    if (on) {
      dialog.append(scene);
      dialog.showModal();
    } else {
      dialog.close();
      find(".request-panel").prepend(scene);
      expand.focus({ preventScroll: true });
    }
  }
  dialog.oncancel = event => {
    event.preventDefault();
    setExpanded(false);
  };
  host.onkeydown = event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.target === slow) return;
    if (event.key === "ArrowRight") actions.move(1);
    else if (event.key === "ArrowLeft") actions.move(-1);
    else if (event.key.toLowerCase() === "r") actions.replay();
    else if (event.key === " " && event.target === scene) actions.pause();
    else return;
    event.preventDefault();
  };
  expand.onclick = () => setExpanded(!dialog.open);
  pause.onclick = actions.pause;
  replay.onclick = actions.replay;
  slow.onchange = () => actions.speed(slow.checked);
  previous.onclick = () => actions.move(-1);
  next.onclick = () => actions.move(1);
  selectors.forEach((button, i) => { button.onclick = () => actions.choose(i); });

  function render(scene) {
    const { index, nodes, address, route, title, detail, hint, running, times } = scene;
    pins.forEach((pin, i) => { pin.hidden = !fallback.hidden || (i < 3 && i >= nodes); });
    if (!scene.registration) pins[3].textContent = address;
    const path = route.map(i => devices[i]).join(" → ");
    const description = path || address;
    canvas.setAttribute("aria-label", description);
    if (!fallback.hidden) {
      const state = scene.registration && path ? "Đang gửi… → Đã đăng ký khi có xác nhận. " : "";
      fallback.textContent = state + description + ". Bật WebGL 2 để xem mô hình 3D.";
    }
    pause.textContent = running ? "Tạm dừng" : "Phát";
    replay.title = scene.registration && index === 0 ? "Mô phỏng lại từ lúc bấm Gửi (R)" : "Phát lại (R)";
    replay.setAttribute("aria-label", replay.title);
    slow.checked = scene.slow;
    metrics.forEach((field, i) => { field.textContent = times[i] == null ? "—" : times[i] + " ms"; });
    selectors.forEach((button, i) => {
      if (i === index) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
    });
    find(".kicker").textContent = "Mô phỏng 3D · " + (index + 1) + " / " + steps.length;
    find("h2").textContent = title;
    find(".request-guide p").textContent = detail;
    find(".request-hint").textContent = hint;
    previous.disabled = index === 0;
    next.textContent = index === steps.length - 1 ? "Từ đầu ↺" : "Tiếp →";
  }

  function unavailable() {
    canvas.hidden = true;
    fallback.hidden = false;
    find(".request-controls").hidden = true;
  }
  return { canvas, pins, render, unavailable, dispose: () => dialog.close() };
}
