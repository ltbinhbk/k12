"use strict";

window.lessonEngines = Object.create(null);
const engineLoads = new Map();

function engineSource(language) {
  if (!engineLoads.has(language)) {
    engineLoads.set(
      language,
      new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "engines/" + language + ".js";
        script.onload = () => resolve(window.lessonEngines[language]);
        script.onerror = () =>
          reject(new Error("Chưa tải được trình chạy. Em hãy thử lại."));
        document.head.append(script);
      }).catch((error) => {
        engineLoads.delete(language);
        throw error;
      }),
    );
  }
  return engineLoads.get(language);
}

// Each run uses a new worker inside an opaque-origin frame. Student code cannot
// access profiles, the parent DOM or the network. The parent owns the deadline.
function frameMain() {
  addEventListener(
    "message",
    (event) => {
      if (event.source !== parent) return;
      const { library, handler, request } = event.data;
      const url = URL.createObjectURL(
        new Blob([library, "\n;", handler], { type: "text/javascript" }),
      );
      const worker = new Worker(url);
      worker.onmessage = (e) => {
        if (typeof e.data?.output === "string")
          parent.postMessage(
            {
              output: e.data.output.slice(0, 10000),
              csv:
                typeof e.data.csv === "string"
                  ? e.data.csv.slice(0, 16000)
                  : null,
            },
            "*",
          );
      };
      worker.onerror = (e) =>
        parent.postMessage({ output: "Lỗi khi chạy: " + e.message }, "*");
      worker.postMessage(request);
    },
    { once: true },
  );
}
async function handleProgram(event) {
  const { language, program, stdin } = event.data;
  let csv = event.data.csv;
  let output = "";
  function write(s) {
    if (output.length + s.length > 9000)
      throw Error("Kết quả quá dài. Hãy thử bộ dữ liệu nhỏ hơn.");
    output += s;
  }
  try {
    if (language === "python") {
      const lines = stdin.split("\n");
      Sk.configure({
        __future__: Sk.python3,
        output: write,
        execLimit: 2500,
        nonreadopen: typeof csv === "string",
        fileopen: (file) => {
          if (file.name === "sach.csv" && file.mode.v === "w") csv = "";
        },
        filewrite: (file, value) => {
          if (file.name !== "sach.csv" || typeof csv !== "string")
            throw Error("Hãy dùng tệp thực hành sach.csv.");
          const line = Sk.ffi.remapToJs(value);
          if (csv.length + line.length > 16000)
            throw Error("Tệp thực hành đã đạt giới hạn 16.000 ký tự.");
          csv += line;
        },
        inputfunTakesPrompt: true,
        inputfun: (prompt) => {
          write(prompt);
          if (!lines.length)
            throw Error(
              "Thiếu dòng đầu vào. Hãy điền thêm dữ liệu để chạy lại.",
            );
          const value = lines.shift();
          write(value + "\n");
          return value;
        },
        read: (name) => {
          if (name === "sach.csv" && typeof csv === "string") return csv;
          if (!Object.hasOwn(Sk.builtinFiles.files, name))
            throw Error("Không tìm thấy tệp " + name);
          return Sk.builtinFiles.files[name];
        },
      });
      await Sk.misceval.asyncToPromise(() =>
        Sk.importMainWithBody("<bai-lam>", false, program, true),
      );
    } else {
      const SQL = await initSqlJs(),
        db = new SQL.Database();
      try {
        db.run("PRAGMA foreign_keys = ON");
        for (const { columns, values } of db.exec(program)) {
          write(columns.join("  |  ") + "\n");
          for (const row of values)
            write(
              row.map((v) => (v === null ? "NULL" : v)).join("  |  ") + "\n",
            );
          write("\n");
        }
      } finally {
        db.close();
      }
    }
    postMessage({
      output: output.trimEnd() || "Đã chạy xong. Chương trình chưa in kết quả.",
      csv,
    });
  } catch (error) {
    postMessage({
      output: (output + "\n" + String(error)).trim().slice(0, 10000),
    });
  }
}
async function runIsolated(request) {
  const library = await engineSource(request.language);
  return new Promise((resolve, reject) => {
    const frame = document.createElement("iframe");
    frame.hidden = true;
    frame.title = "Trình chạy bài thực hành";
    frame.setAttribute("sandbox", "allow-scripts");
    const policy =
      "default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; worker-src blob:; connect-src 'none'; base-uri 'none'; form-action 'none'";
    frame.srcdoc =
      '<meta http-equiv="Content-Security-Policy" content="' +
      policy +
      '"><script>(' +
      frameMain.toString() +
      ")();<\/script>";
    const finish = () => {
      clearTimeout(timer);
      window.removeEventListener("message", receive);
      frame.remove();
    };
    const receive = (e) => {
      if (
        e.source !== frame.contentWindow ||
        typeof e.data?.output !== "string"
      )
        return;
      finish();
      resolve(e.data);
    };
    const timer = setTimeout(() => {
      finish();
      reject(
        Error(
          "Đã dừng sau 6 giây. Em hãy kiểm tra vòng lặp hoặc giảm số dòng dữ liệu.",
        ),
      );
    }, 6000);
    window.addEventListener("message", receive);
    frame.onload = () =>
      frame.contentWindow.postMessage(
        {
          library,
          handler: "self.onmessage = " + handleProgram.toString() + ";",
          request,
        },
        "*",
      );
    document.body.append(frame);
  });
}
const sqlExample = [
  "CREATE TABLE Phong (ma TEXT PRIMARY KEY, ten TEXT, toa TEXT);",
  "CREATE TABLE Dat (",
  "  ma_phong TEXT NOT NULL REFERENCES Phong(ma),",
  "  ngay TEXT NOT NULL, khung TEXT NOT NULL,",
  "  UNIQUE (ma_phong, ngay, khung)",
  ");",
  "INSERT INTO Phong VALUES ('P01', 'Tin học', 'A'), ('P02', 'Tin học', 'B');",
  "INSERT INTO Dat VALUES ('P01', '2026-03-08', 'K1'),",
  "                       ('P02', '2026-03-08', 'K1'),",
  "                       ('P01', '2026-03-09', 'K1');",
  "",
  "SELECT * FROM Dat ORDER BY ngay, ma_phong;",
].join("\n");
const lookupExample = [
  'ds = [{"ma": "S01", "ten": "Gió"}, {"ma": "S02", "ten": "Mưa"}, {"ma": "S03", "ten": "Gió"}]',
  "",
  "def tra_sach(ds, ma):",
  "    for cuon in ds:",
  '        if cuon["ma"] == ma:',
  "            return cuon",
  "    return None",
  "",
  "# Hàm tra cứu trả kết quả. Phần gọi quyết định in gì.",
  'for ma in ["S01", "S99"]:',
  "    cuon = tra_sach(ds, ma)",
  '    print(ma, cuon["ten"] if cuon is not None else "Không tìm thấy")',
].join("\n");
function codeLabLanguage(g, n) {
  if (g === 6 || g === 7) return "python";
  if (g === 10 && ((n >= 11 && n <= 20) || n > 25)) return "sql";
  return null;
}
function mountCodeLab(host, language, g, n, saved, onEdit) {
  const label = language === "sql" ? "SQL" : "Python";
  const initial =
    language === "sql"
      ? sqlExample
      : g === 7 && n <= 5
        ? lookupExample
        : g === 7
          ? 'sach = [{"ma": "S01", "ten": "Dế Mèn"}]\nfor cuon in sach:\n    print(cuon["ma"], cuon["ten"])'
          : n <= 2
            ? 'print("Quầy vé")'
            : 'tuoi = input("Tuổi: ")\nprint(tuoi)';
  // Leave the individual end-of-year challenge blank for the first attempt.
  let model = {
    program:
      n === 35
        ? ""
        : g === 7 && n >= 11
          ? 'with open("sach.csv", "r") as tep:\n    print(tep.read())'
          : initial,
    stdin: g === 6 ? "12" : "",
    csv: g === 7 ? "ma,ten,trang_thai\nS01,Dế Mèn,rảnh\n" : null,
    output: "",
    ...saved,
  };
  host.innerHTML =
    '<label class="field">Mã ' +
    label +
    '<textarea class="code" spellcheck="false" maxlength="20000" rows="7"></textarea></label>' +
    (language === "python"
      ? '<label class="field">Dữ liệu cho input() · mỗi giá trị một dòng<textarea class="stdin" rows="2" maxlength="4000"></textarea></label>'
      : "") +
    (g === 7
      ? '<label class="field">Tệp thực hành sach.csv<textarea class="csv-file" rows="3" maxlength="16000" spellcheck="false"></textarea></label><p class="small">Dùng open("sach.csv", "r"), "w" hoặc "a" để đọc, ghi hoặc thêm dòng. Nội dung tệp được giữ sau lượt chạy thành công.</p>'
      : "") +
    '<p class="small">Mỗi lượt chạy bắt đầu với ' +
    (language === "sql"
      ? "cơ sở dữ liệu SQLite trống."
      : "bộ nhớ mới. Skulpt hỗ trợ các lệnh Python cơ bản.") +
    "</p>" +
    '<div class="actions"><button class="primary run-code">Chạy ' +
    label +
    ' ▷</button></div><pre class="console" role="status" aria-live="polite"></pre>';
  const code = host.querySelector(".code"),
    input = host.querySelector(".stdin"),
    output = host.querySelector(".console"),
    run = host.querySelector(".run-code");
  const file = host.querySelector(".csv-file");
  host.querySelectorAll("textarea").forEach(field => K12PhotoInput.attach(field));
  code.value = model.program;
  if (input) input.value = model.stdin;
  if (file) file.value = model.csv;
  output.textContent = model.output;
  function edit() {
    model = {
      program: code.value,
      stdin: input?.value || "",
      csv: file?.value ?? null,
      output: "",
    };
    output.textContent = "";
    onEdit(model);
  }
  code.oninput = edit;
  if (input) input.oninput = edit;
  if (file) file.oninput = edit;
  run.onclick = async () => {
    const snapshot = { ...model };
    run.disabled = true;
    output.textContent = "Đang chạy…";
    let result;
    try {
      result = await runIsolated({ language, ...snapshot });
    } catch (error) {
      result = { output: error.message };
    }
    run.disabled = false;
    if (
      !host.isConnected ||
      snapshot.program !== model.program ||
      snapshot.stdin !== model.stdin ||
      snapshot.csv !== model.csv
    )
      return;
    model = { ...model, csv: result.csv ?? model.csv, output: result.output };
    if (file) file.value = model.csv;
    output.textContent = model.output;
    onEdit(model);
  };
}
