"use strict";

function temperatureLab(area, saved, commit) {
  const hours = ["08:00", "10:00", "12:00"];
  const dayB = [25, 29, 29];
  const dayA = [...(saved?.dayA || [26, 28, 30])];
  area.innerHTML = `<p>Đổi nhiệt độ ngày A rồi so với ngày B. Xóa một số để biểu diễn lần đo bị thiếu.</p>
    <div class="measure-controls"></div>
    <canvas width="640" height="235" class="weather-plot" aria-hidden="true"></canvas>
    <div class="measure-chart" aria-label="So sánh nhiệt độ theo giờ"></div>
    <p class="small" role="status"></p>`;
  const controls = $(".measure-controls", area);
  const chart = $(".measure-chart", area);
  const status = $("[role=status]", area);
  function show() {
    const plot = $("canvas", area),
      ctx = plot.getContext("2d");
    if (ctx) {
      const x = (i) => 66 + i * 250,
        y = (v) => 188 - v * 3;
      ctx.clearRect(0, 0, plot.width, plot.height);
      ctx.font = "18px system-ui";
      ctx.fillStyle = "#43554a";
      ctx.fillText("°C", 7, 22);
      [0, 10, 20, 30, 40, 50].forEach((t) => {
        ctx.fillText(String(t), 12, y(t) + 5);
        ctx.fillStyle = "#d4ddd2";
        ctx.fillRect(46, y(t), 565, 1);
        ctx.fillStyle = "#43554a";
      });
      hours.forEach((hour, i) => ctx.fillText(hour, x(i) - 22, 222));
      [dayA, dayB].forEach((values, d) => {
        ctx.strokeStyle = ctx.fillStyle = d ? "#83649b" : "#386d50";
        ctx.lineWidth = 4;
        ctx.setLineDash(d ? [8, 5] : []);
        ctx.beginPath();
        values.forEach((v, i) => {
          if (v === null) return;
          if (i === 0 || values[i - 1] === null) ctx.moveTo(x(i), y(v));
          else ctx.lineTo(x(i), y(v));
        });
        ctx.stroke();
        values.forEach((v, i) => {
          if (v === null) return;
          if (d) ctx.fillRect(x(i) - 4, y(v) - 4, 8, 8);
          else {
            ctx.beginPath();
            ctx.arc(x(i), y(v), 5, 0, 2 * Math.PI);
            ctx.fill();
          }
        });
      });
    }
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
