"use strict";

(() => {
  const subjects = new Map([
    ["chemistry-lab", "Hóa học"],
    ["physics-lab", "Vật lý"],
    ["biology-lab", "Sinh học"],
    ["solar-system", "Hệ Mặt Trời"]
  ]);
  const scene = new URLSearchParams(location.search).get("scene");
  const subject = subjects.get(scene);
  if (!subject) return;

  document.title = subject + " · Phòng thí nghiệm · VNEST K12";
  document.querySelector("h1").textContent = subject;

  // PAMCloud embeds the scene alone. The full catalog link also includes its group.
  const catalog = "https://portal.pamcloud.vn/dts/catalog/";
  const external = document.getElementById("external");
  external.href = catalog + "?" + new URLSearchParams({group: "Giáo dục", scene});
  external.hidden = false;

  const frame = document.createElement("iframe");
  frame.title = subject + " · Mô phỏng trên PAMCloud";
  frame.referrerPolicy = "no-referrer";
  frame.allowFullscreen = true;
  frame.src = catalog + "?scene=" + scene;
  document.querySelector("main").replaceChildren(frame);
})();
