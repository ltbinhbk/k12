"use strict";

function drawTemperaturePlot(plot, readings, includeB = true) {
  const ctx = plot.getContext("2d");
  if (!ctx) return;
  ctx.clearRect(0, 0, plot.width, plot.height);
  if (!readings.length) return;
  const start = readings[0].minute, end = readings.at(-1).minute;
  const x = row => start === end ? 320 : 66 + 500 * (row.minute - start) / (end - start);
  const y = value => plot.height - 52 - value * 5;
  ctx.font = "25px system-ui";
  ctx.setLineDash([]);
  ctx.fillStyle = "#43554a";
  ctx.fillText("°C", 7, 24);
  for (const t of [0, 10, 20, 30, 40, 50]) {
    ctx.fillText(String(t), 7, y(t) + 7);
    ctx.fillStyle = "#d4ddd2";
    ctx.fillRect(46, y(t), 565, 1);
    ctx.fillStyle = "#43554a";
  }
  let lastLabel = -Infinity;
  for (const row of readings) {
    const px = x(row);
    if (row.minute === end || (px - lastLabel >= 84 && px <= 482)) {
      ctx.fillText(row.hour, px - 33, plot.height - 12);
      lastLabel = px;
    }
  }
  for (const day of includeB ? ["a", "b"] : ["a"]) {
    ctx.strokeStyle = ctx.fillStyle = day === "a" ? "#386d50" : "#83649b";
    ctx.lineWidth = 4;
    ctx.setLineDash(day === "a" ? [] : [8, 5]);
    ctx.beginPath();
    let connected = false;
    for (const row of readings) {
      const value = row[day];
      if (value !== null) {
        if (connected) ctx.lineTo(x(row), y(value));
        else ctx.moveTo(x(row), y(value));
      }
      connected = value !== null;
    }
    ctx.stroke();
    for (const row of readings) {
      if (row[day] === null) continue;
      if (day === "b") ctx.fillRect(x(row) - 4, y(row[day]) - 4, 8, 8);
      else {
        ctx.beginPath();
        ctx.arc(x(row), y(row[day]), 8, 0, 2 * Math.PI);
        ctx.fill();
      }
    }
  }
}

// Keep the original student table as the only saved copy. Blank cells break the line.
function temperatureReadings(rows, includeB = true) {
  const readings = [];
  function temperature(cell = "") {
    const text = cell.trim().replace(",", ".").replace(/\s*°\s*C$/i, "");
    if (!text || /^N\/?A$/i.test(text)) return null;
    return /^\d+(?:\.\d+)?$/.test(text) && Number(text) <= 50 ? Number(text) : NaN;
  }
  for (const [i, row] of rows.entries()) {
    if (!row.some(cell => cell.trim())) continue;
    const label = "Hàng " + (i + 1) + " · ";
    const match = /^(\d{1,2})(?:\s*(?:h|giờ|:)\s*(\d{1,2})?)?$/i.exec(row[0]?.trim());
    if (!match || +match[1] > 23 || +(match[2] || 0) > 59)
      return { error: label + "Điền giờ đo, ví dụ 08:00." };
    const minute = Number(match[1]) * 60 + Number(match[2] || 0);
    if (readings.length && minute <= readings.at(-1).minute)
      return { error: label + "Xếp giờ đo từ sớm đến muộn, mỗi giờ chỉ ghi một hàng." };
    const a = temperature(row[1]), b = includeB ? temperature(row[2]) : null;
    if (Number.isNaN(a) || Number.isNaN(b))
      return { error: label + "Ngày " + (Number.isNaN(a) ? "A" : "B") +
        " cần một số từ 0 đến 50 °C. Nếu thiếu số đo, em để trống hoặc viết NA." };
    const hour = match[1].padStart(2,"0") + ":" + (match[2] || "0").padStart(2,"0");
    readings.push({ minute, hour, a, b });
  }
  return { readings };
}

function missingReadingHint(readings) {
  const hours = ["08:00", "10:00", "12:00"];
  if (readings.length !== hours.length || readings.some((row, i) => row.hour !== hours[i]))
    return "Giữ đủ ba hàng 8 giờ, 10 giờ và 12 giờ. Khi máy hết pin, em vẫn cần ghi giờ hẹn đo.";
  const [morning, middle, noon] = readings;
  if (middle.a === 0)
    return "Em vừa vẽ một điểm ở 0 °C lúc 10 giờ. Khi máy hết pin, em có đọc được số 0 trên máy không? Thử để trống ô đó hoặc ghi NA.";
  if (middle.a !== null)
    return "Em kiểm tra lại số ở 10 giờ nhé. Sổ có ghi nhiệt độ lúc ấy không? Với lần thiếu số đo, em có thể để trống ô hoặc ghi NA.";
  if (morning.a !== 26 || noon.a !== 30)
    return "Em đã đánh dấu đúng lần thiếu số đo. So lại hai lần máy còn hoạt động với sổ đo ngày A, 26 °C lúc 8 giờ và 30 °C lúc 12 giờ.";
  return "";
}

function updateTemperatureCheck(area, readings, practice) {
  let check = $(".plot-check", area);
  if (!check) {
    check = document.createElement("div");
    check.className = "plot-check";
    check.innerHTML = `<button class="secondary" type="button">Kiểm tra bảng ngày A</button>
      <p class="feedback" role="status"></p>`;
    check.append(extraPractice(practice, { title: "Thử thêm với máy đo mưa" }));
    area.append(check);
  }
  check.hidden = !readings?.length;
  const feedback = $(".feedback", check);
  const next = $(".extra-practice", check);
  feedback.textContent = "";
  next.hidden = true;
  $("button", check).onclick = () => {
    const hint = missingReadingHint(readings);
    feedback.classList.toggle("wrong", !!hint);
    feedback.textContent = hint ||
      "Bảng khớp với sổ đo. Hai chấm tròn là hai lần có số đo. Khoảng trống lúc 10 giờ cho biết ta chưa có số đo lúc ấy.";
    next.hidden = !!hint;
  };
}

function updateTemperatureProject(area, rows, practice) {
  const includeB = $("#compare-day", area).checked;
  const { error, readings } = temperatureReadings(rows, includeB);
  const status = $(".plot-status", area);
  const plot = $(".weather-plot", area);
  if (practice) updateTemperatureCheck(area, readings, practice);
  plot.hidden = !!error || !readings.length;
  if (plot.hidden) {
    status.textContent = error || "Điền giờ và số đo vào bảng để vẽ biểu đồ.";
    return;
  }
  drawTemperaturePlot(plot, readings, includeB);
  const count = day => readings.filter(row => row[day] !== null).length;
  status.textContent = "● Ngày A có " + count("a") + " điểm." +
    (includeB ? " ■ Ngày B có " + count("b") + " điểm." : "");
}

function temperatureLab(area, saved, commit) {
  const hours = ["08:00", "10:00", "12:00"];
  const dayB = [25, 29, 29];
  const dayA = [...(saved?.dayA || [26, 28, 30])];
  area.innerHTML = `<p>Đổi nhiệt độ ngày A rồi so với ngày B. Xóa một số để biểu diễn lần đo bị thiếu.</p>
    <div class="measure-controls"></div>
    <canvas width="640" height="352" class="weather-plot" aria-hidden="true"></canvas>
    <div class="measure-chart" aria-label="So sánh nhiệt độ theo giờ"></div>
    <p class="small" role="status"></p>`;
  const controls = $(".measure-controls", area);
  const chart = $(".measure-chart", area);
  const status = $("[role=status]", area);
  function show() {
    drawTemperaturePlot($("canvas", area), hours.map((hour, i) =>
      ({ hour, minute: Number(hour.slice(0, 2)) * 60, a: dayA[i], b: dayB[i] })));
    chart.innerHTML = `<table><thead><tr><th scope="col">Giờ</th>
      <th scope="col">● Ngày A</th><th scope="col">■ Ngày B</th></tr></thead>
      <tbody>${hours
        .map(
          (hour, i) => `<tr><th scope="row">${hour}</th>
        <td>${dayA[i] === null ? "Thiếu số đo" : esc(dayA[i]) + " °C"}</td><td>${dayB[i]} °C</td></tr>`,
        )
        .join("")}
      </tbody></table>`;
  }

  hours.forEach((hour, i) => {
    const label = document.createElement("label");
    label.className = "field";
    label.textContent = hour + " · Ngày A (°C)";
    const input = document.createElement("input");
    input.type = "number";
    input.min = 0;
    input.max = 50;
    input.step = "any";
    input.value = dayA[i] ?? "";
    input.oninput = () => {
      if (!input.validity.valid) {
        status.textContent =
          "Biểu đồ dùng thang từ 0 đến 50 °C. Hãy nhập một số trong khoảng đó.";
        return;
      }
      const value = input.value === "" ? null : input.valueAsNumber;
      dayA[i] = value;
      show();
      const diff = value - dayB[i];
      status.textContent =
        value === null
          ? hour + " thiếu số đo ngày A, chưa thể so sánh hai ngày."
          : hour +
            (diff === 0
              ? " hai ngày bằng nhau."
              : " ngày A " +
                (diff > 0 ? "cao hơn" : "thấp hơn") +
                " ngày B " +
                Number(Math.abs(diff).toFixed(4)) +
                " °C.");
      commit({ dayA: [...dayA] });
    };
    label.append(input);
    controls.append(label);
  });
  show();
}

function bookingLab(area, saved, commit) {
  const booked = new Set(
    saved?.booked ?? ["P01|08/03|K1", "P02|08/03|K1", "P01|09/03|K1"],
  );
  area.innerHTML = `<p>Chọn phòng, ngày và khung giờ. Thử đặt cùng một lượt hai lần, rồi đổi phòng hoặc hủy lượt.</p>
    <div class="booking-controls"></div><div class="actions">
    <button class="secondary" data-book>Đặt phòng</button><button class="secondary" data-cancel>Hủy lượt</button></div>
    <p class="feedback" role="status"></p><h3>Lịch phòng trong mô phỏng</h3><ul class="booking-list"></ul>`;
  const controls = $(".booking-controls", area);
  function select(text, values, initial) {
    const label = document.createElement("label");
    label.className = "field";
    label.textContent = text;
    const field = document.createElement("select");
    values.forEach((v) => field.add(new Option(v, v)));
    field.value = values.includes(initial) ? initial : values[0];
    label.append(field);
    controls.append(label);
    return field;
  }
  const room = select("Phòng", ["P01", "P02"], saved?.room);
  const day = select("Ngày", ["08/03", "09/03"], saved?.day);
  const time = select("Khung giờ", ["K1", "K2"], saved?.time);
  const status = $("[role=status]", area);
  function persist() {
    commit({
      room: room.value,
      day: day.value,
      time: time.value,
      booked: [...booked],
      message: status.textContent,
    });
  }
  function show() {
    const list = $(".booking-list", area);
    list.replaceChildren();
    for (const key of [...booked].sort()) {
      const li = document.createElement("li");
      li.textContent = key.split("|").join(" · ");
      list.append(li);
    }
    if (!booked.size) list.textContent = "Chưa có lượt đặt.";
  }
  function apply(reserve) {
    const key = [room.value, day.value, time.value].join("|");
    let result;
    if (reserve && booked.has(key))
      result = "Khung đã có người đặt. Lịch giữ nguyên.";
    else if (reserve) {
      booked.add(key);
      result = "Đã thêm một lượt đặt.";
    } else
      result = booked.delete(key)
        ? "Đã hủy lượt đặt. Khung giờ này trống."
        : "Khung này chưa có lượt để hủy.";
    status.textContent = key.split("|").join(" · ") + " — " + result;
    show();
    persist();
  }
  $("[data-book]", area).onclick = () => apply(true);
  $("[data-cancel]", area).onclick = () => apply(false);
  controls.onchange = () => {
    status.textContent = "";
    persist();
  };
  status.textContent = saved?.message || "";
  show();
}
