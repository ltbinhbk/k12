"use strict";

// Subject records keep their original IDs. Only an explicit family link connects them.
const K12Family = (() => {
  const directoryKey = "k12.family.v1";
  const selectionKey = "k12.family.selected";
  const cs = "k12.pixel-lab.v1.";
  const aiPrefix = id => "k12.ai.v1." + id + ".";
  function aiRecords(id) {
    const start = aiPrefix(id);
    return Object.fromEntries(Object.keys(localStorage).filter(key => key.startsWith(start))
      .map(key => [key.slice(start.length), JSON.parse(localStorage.getItem(key))]));
  }
  const avatars = ["🐻", "🦊", "🐰", "🐼", "🐯", "🐳"];
  const directory = () => JSON.parse(localStorage.getItem(directoryKey) || "[]");
  const people = () => JSON.parse(localStorage.getItem(cs + "people") || '[{"id":"first","name":"Bạn học"}]');
  const selected = () => directory().find(p => p.id === localStorage.getItem(selectionKey));
  const choose = id => localStorage.setItem(selectionKey, id);
  function display(subject, profile) {
    if (!profile) return profile;
    try {
      const linked = directory().find(p => p[subject] === profile.id);
      if (linked) return {...profile,name:linked.name,avatar:linked.avatar};
    } catch { /* A subject profile is also usable on its own. */ }
    return profile;
  }
  function subjectId(subject) {
    try { return selected()?.[subject]; } catch { return undefined; }
  }
  function enterSubject(subject) {
    const url = new URL(location.href);
    const id = url.searchParams.get("ho-so");
    if (id) {
      url.searchParams.delete("ho-so");
      history.replaceState(null, "", url);
      try {
        const child = directory().find(p => p.id === id);
        if (child) { choose(child.id); return child[subject]; }
      } catch { /* Fall back to the subject's own profile. */ }
    }
    return subjectId(subject);
  }
  function switchSubject(subject, id) {
    try {
      const child = directory().find(p => p[subject] === id);
      if (child) choose(child.id);
      else localStorage.removeItem(selectionKey);
    } catch { /* Subject apps can still work in memory. */ }
  }
  function connect(onBlocked) {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open("english-studio-local", 1);
      request.onupgradeneeded = () => {
        for (const store of ["profiles", "prefs", "audio"]) request.result.createObjectStore(store);
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
      if (onBlocked) request.onblocked = onBlocked;
    });
  }
  function legacyProfile(curriculum) {
    let marks;
    try { marks = JSON.parse(localStorage.getItem("english-studio-marks") || "{}"); } catch { return null; }
    const keys = Object.keys(marks || {}).filter(k => {
      const [g,i] = k.split("-");
      return marks[k] && /^\d-\d{1,2}$/.test(k) && curriculum[g]?.[i];
    });
    if (!keys.length) return null;
    const grade = Number(keys[0].split("-")[0]);
    return { id:"legacy-v1",name:"Hồ sơ cũ",avatar:"🐻",grade,cursor:[grade,0],version:0,drafts:{},
      history:Object.fromEntries(keys.map(k => [k,[{legacy:true}]])) };
  }
  async function migrateLegacy(db, curriculum) {
    const profile = legacyProfile(curriculum);
    if (!profile) return;
    await new Promise((resolve,reject) => {
      const tx = db.transaction("profiles","readwrite"), table = tx.objectStore("profiles");
      const check = table.get(profile.id);
      check.onsuccess = () => { if (!check.result) table.add(profile,profile.id); };
      tx.oncomplete = resolve;
      tx.onabort = () => reject(tx.error);
    });
  }
  function get(db, store, key) {
    return new Promise((resolve, reject) => {
      const table = db.transaction(store).objectStore(store);
      const req = key === undefined ? table.getAll() : table.get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  function records(owner, kinds = ["exam","lesson"]) {
    const result = {};
    const prefs = localStorage.getItem(cs + "prefs." + owner);
    if (prefs) result.prefs = JSON.parse(prefs);
    for (const full of Object.keys(localStorage)) {
      for (const kind of kinds) {
        const start = cs + kind + "." + owner + ".";
        if (full.startsWith(start)) result[kind + "." + full.slice(start.length)] = JSON.parse(localStorage.getItem(full));
      }
    }
    return result;
  }

  // Prepare new CS keys under a fresh ID, then publish the directory entry only when
  // the English transaction succeeds. Existing subject data is linked in place.
  function add(db, {name, avatar, grade, englishId, scienceId, backup, audio = []}) {
    const write = async () => {
      const all = directory(), roster = people();
      if (all.some(p => (englishId && p.english === englishId) || (scienceId && p.science === scienceId)))
        throw Error("Hồ sơ môn học này đã được liên kết. Chọn lại hồ sơ của bé.");
      if (scienceId && !roster.some(p => p.id === scienceId)) throw Error("Không tìm thấy hồ sơ Khoa học máy tính.");
      if (englishId && !await get(db, "profiles", englishId)) throw Error("Không tìm thấy hồ sơ Tiếng Anh.");
      const id = "p-" + Array.from(crypto.getRandomValues(new Uint32Array(4)),n => n.toString(16).padStart(8,"0")).join("");
      const child = {id, name, avatar, english: englishId || id, science: scienceId || id};
      const enGrade = Math.min(9, grade);
      const english = backup?.english || {grade: enGrade, cursor: [enGrade,0], drafts: {}, history: {}};
      const data = backup?.science || {prefs: {grade, recent: {}}};
      const staged = [];
      let previousSelection, previousRoster, publishedRoster;
      try {
        for (const [unit, record] of Object.entries(backup?.ai || {})) {
          const key = aiPrefix(id) + unit;
          localStorage.setItem(key, JSON.stringify(record));
          staged.push(key);
        }
        if (!scienceId) {
          for (const [suffix, value] of Object.entries(data)) {
            const [kind,...parts] = suffix.split(".");
            const key = cs + [kind, id, ...parts].join(".");
            localStorage.setItem(key, JSON.stringify(value));
            staged.push(key);
          }
        }
        if (!englishId) await new Promise((resolve, reject) => {
          const tx = db.transaction(["profiles","audio"],"readwrite");
          tx.objectStore("profiles").add({...english, name, avatar, id, version: 0}, id);
          for (const [key, blob] of audio) tx.objectStore("audio").add(blob, id + "/" + key);
          tx.oncomplete = resolve;
          tx.onabort = () => reject(tx.error || Error("Chưa lưu được hồ sơ."));
        });
        if (!scienceId) {
          previousRoster = localStorage.getItem(cs + "people");
          publishedRoster = JSON.stringify([...people(), {id,name}]);
          localStorage.setItem(cs + "people", publishedRoster);
        }
        previousSelection = localStorage.getItem(selectionKey);
        choose(id);
        localStorage.setItem(directoryKey, JSON.stringify([...directory(), child]));
      } catch (error) {
        for (const key of staged) localStorage.removeItem(key);
        if (localStorage.getItem(selectionKey) === id) {
          if (previousSelection) choose(previousSelection);
          else localStorage.removeItem(selectionKey);
        }
        if (publishedRoster && localStorage.getItem(cs + "people") === publishedRoster) {
          if (previousRoster === null) localStorage.removeItem(cs + "people");
          else localStorage.setItem(cs + "people", previousRoster);
        }
        if (!englishId) await new Promise((resolve, reject) => {
          const tx = db.transaction(["profiles","audio"], "readwrite");
          tx.objectStore("profiles").delete(id);
          tx.objectStore("audio").delete(IDBKeyRange.bound(id + "/", id + "/\uffff"));
          tx.oncomplete = resolve;
          tx.onabort = () => reject(tx.error);
        });
        throw error;
      }
      return child;
    };
    return navigator.locks ? navigator.locks.request(directoryKey, write) : write();
  }
  return {avatars, directory, people, selected, choose, display, subjectId, enterSubject, switchSubject, connect, get,
    legacyProfile, migrateLegacy, records, aiPrefix, aiRecords, add, selectionKey, directoryKey};
})();
