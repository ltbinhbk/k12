"use strict";

(() => {
  const el = (tag, text, css) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (css) node.className = css;
    return node;
  };
  const filter = document.getElementById("filter");
  const gradeName = grade => grade === 0 ? "Mẫu giáo" : "Lớp " + grade;
  aiCourse.forEach((_,g) => filter.add(new Option(gradeName(g), g)));
  const initial = new URLSearchParams(location.search).get("lop");
  if (initial !== null && [...filter.options].some(o => o.value === initial)) filter.value = initial;

  function render() {
    const sheets = document.getElementById("sheets"), contents = document.getElementById("contents");
    document.getElementById("course-link").href = "index.html" + (filter.value === "all" ? "" : "#lop/" + filter.value);
    sheets.replaceChildren(); contents.replaceChildren();
    aiCourse.forEach((course,g) => {
      if (filter.value !== "all" && filter.value !== String(g)) return;
      const grade = gradeName(g), group = el("section","","unit");
      const entry = el("li"), anchor = el("a",grade + " · " + course.theme);
      anchor.href = "#khoi-" + g; entry.append(anchor); contents.append(entry);
      function sheet(heading) {
        const section = el("div","","sheet");
        section.append(el("p", grade + " · Sử dụng AI", "kicker"),el("h2",heading));
        group.append(section);
        return section;
      }
      let page = sheet(course.theme);
      page.id = "khoi-" + g;
      page.append(el("p","Mục tiêu · " + course.goal));
      course.lessons.forEach((lesson,i) => {
        if (i === 2) page = sheet("Vận dụng và dự án");
        const article = el("article"), list = el("ul");
        article.append(el("h3","Bài " + (i+1) + " · " + lesson.title),el("p",lesson.idea),
          el("h4","Hỏi học sinh"),el("p",lesson.question));
        for (let j=0;j<3;j++) list.append(el("li",lesson.options[(g+i+1+j)%3]));
        article.append(list,el("p","Đáp án · " + lesson.options[0].replace(/[.!?]$/, "") + ". " + lesson.reason),
          el("h4","Đến lượt em"),el("p",lesson.task));
        page.append(article);
      });
      const project = el("article"), checks = el("ol");
      course.project.steps.forEach(step => checks.append(el("li",step)));
      project.append(el("h3","Dự án · " + course.project.title),el("p",course.project.brief),
        el("h4","Bằng chứng cần quan sát"),checks);
      page.append(project);
      sheets.append(group);
    });
  }
  filter.onchange = render;
  document.getElementById("print").onclick = () => window.print();
  render();
})();
