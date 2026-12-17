"use strict";

const K12UI = (() => {
  function element(tag, css, label) {
    const el = document.createElement(tag);
    if (css) el.className = css;
    if (label) el.textContent = label;
    return el;
  }

  function fold(text) {
    return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replaceAll("đ", "d");
  }

  // The course owns routes, attempts and completion. The outline only displays them.
  function outline(root, title, groups, unit = "bài") {
    const frame = element("div", "study-frame");
    const page = element("div", "study-page");
    page.append(...root.childNodes);
    const rail = element("aside", "study-rail");
    rail.setAttribute("aria-label", "Mục lục " + title);
    const toggle = element("button", "study-toggle", title);
    toggle.type = "button";
    toggle.setAttribute("aria-controls", "study-index");
    toggle.setAttribute("aria-expanded", "false");
    const index = element("div", "study-index");
    index.id = "study-index";
    const search = element("input", "study-search");
    search.type = "search";
    search.placeholder = "Tìm bài học…";
    search.setAttribute("aria-label", "Tìm bài trong mục lục");
    const tree = element("div", "study-tree");
    const empty = element("div", "study-empty", "Chưa tìm thấy bài phù hợp.");
    empty.hidden = true;
    empty.setAttribute("role", "status");
    const entries = [];
    const folders = groups.map(({ name, items }) => {
      const folder = element("details", "study-folder");
      folder.open = items.some(item => item.current);
      const heading = element("summary");
      heading.append(element("i"), element("span", "", name));
      folder.append(heading);
      const rows = items.map(item => {
        const row = element(item.href ? "a" : "button", "study-row");
        if (item.href) row.href = item.href;
        else {
          row.type = "button";
          row.dataset.resume = item.resume;
        }
        if (item.current) row.setAttribute("aria-current", "page");
        const number = String(entries.length + 1).padStart(2, "0");
        const marker = element("span", "study-number", number);
        row.append(marker, element("span", "", item.title));
        folder.append(row);
        entries.push({ marker, number, item });
        return { row, text: fold([name, number, item.title].join(" ")) };
      });
      tree.append(folder);
      return { folder, rows, expanded: folder.open };
    });

    const footer = element("div", "study-total");
    const progress = element("progress");
    progress.max = entries.length;
    progress.setAttribute("aria-label", "Tiến độ " + title);
    const count = element("span");
    footer.append(count, progress);
    function refresh() {
      let done = 0;
      for (const { marker, number, item } of entries) {
        const complete = item.completed();
        if (complete) done++;
        marker.textContent = complete ? "✓" : number;
        marker.setAttribute("aria-label", Number(number) + (complete ? ", đã xong" : ""));
      }
      count.textContent = done + " / " + entries.length + " " + unit;
      progress.value = done;
    }

    let filtering = false;
    search.addEventListener("input", () => {
      const query = fold(search.value.trim());
      let matches = 0;
      for (const group of folders) {
        if (!filtering) group.expanded = group.folder.open;
        for (const { text, row } of group.rows) {
          row.hidden = !text.includes(query);
          if (!row.hidden) matches++;
        }
        group.folder.hidden = group.rows.every(({ row }) => row.hidden);
        group.folder.open = query ? !group.folder.hidden : group.expanded;
      }
      filtering = !!query;
      empty.hidden = matches > 0;
    });
    search.addEventListener("keydown", event => {
      if (event.key === "Enter" && !event.isComposing && filtering) {
        tree.querySelector(".study-row:not([hidden])")?.click();
      }
    });
    function centerCurrent() {
      const current = tree.querySelector("[aria-current]");
      if (current && !filtering) tree.scrollTop = Math.max(0, current.offsetTop - tree.clientHeight / 2);
    }
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      if (open) centerCurrent();
    });
    tree.addEventListener("click", event => {
      if (event.target.closest(".study-row")) toggle.setAttribute("aria-expanded", "false");
    });

    index.append(element("strong", "study-name", title), search, tree, empty, footer);
    rail.append(toggle, index);
    frame.append(rail, page);
    root.append(frame);
    refresh();
    centerCurrent();
    return refresh;
  }

  return { outline };
})();
