"use strict";

window.K12PhotoInput = (() => {
  // Keep the complete base64 JSON request below the relay's 2 MiB limit.
  const maxDataUrl = 1800000;
  function compress(source, width, height) {
    if (!width || !height) throw new Error("Chưa thấy hình. Em hãy chụp lại nhé.");
    const canvas = document.createElement("canvas");
    try {
      let scale = Math.min(1, 2048 / Math.max(width, height));
      const ctx = canvas.getContext("2d");
      for (let pass = 0; pass < 4; pass++) {
        canvas.width = Math.max(1, Math.round(width * scale));
        canvas.height = Math.max(1, Math.round(height * scale));
        ctx.fillStyle = "white";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
        const jpeg = canvas.toDataURL("image/jpeg", 0.86);
        if (jpeg.startsWith("data:image/jpeg;base64,") && jpeg.length <= maxDataUrl) return jpeg;
        scale *= 0.78;
      }
      throw new Error("Ảnh còn quá lớn. Em hãy chụp gần đoạn chữ cần đọc.");
    } finally {
      canvas.width = canvas.height = 0;
    }
  }
  async function preparePhoto(file) {
    if (file.size > 32 * 1024 * 1024) throw new Error("Ảnh lớn hơn 32 MB. Em hãy chụp riêng phần bài cần đọc.");
    if (file.type === "image/svg+xml" || (file.type && !file.type.startsWith("image/")))
      throw new Error("Hãy chọn một ảnh chụp, ví dụ JPG hoặc PNG.");
    const url = URL.createObjectURL(file);
    const image = new Image();
    try {
      image.src = url;
      try { await image.decode(); }
      catch { throw new Error("Thiết bị chưa mở được ảnh này. Em có thể chụp lại hoặc chọn ảnh JPG, PNG."); }
      return compress(image, image.naturalWidth, image.naturalHeight);
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  function open(field) {
    if (!field?.isConnected || field.readOnly || field.disabled) return;
    const original = field.value;
    const cursor = field.selectionEnd ?? original.length;
    const dialog = document.createElement("dialog");
    dialog.className = "photo-dialog";
    dialog.setAttribute("aria-labelledby", "photo-title");
    dialog.innerHTML = `
      <header><h2 id="photo-title">Nhập bài từ ảnh</h2><button type="button" data-close>Đóng</button></header>
      <p class="photo-field"></p>
      <p>Chụp gần phần chữ, đủ sáng. Giữ tên và khuôn mặt ngoài khung hình.</p>
      <div class="photo-actions">
        <button type="button" class="photo-primary" data-camera>📷 Chụp bài</button>
        <button type="button" data-album>Chọn ảnh có sẵn</button>
        <button type="button" data-native hidden>Mở camera của thiết bị</button>
        <input type="file" accept="image/*" capture="environment" data-capture hidden>
        <input type="file" accept="image/*" data-file hidden>
      </div>
      <div data-viewfinder hidden>
        <video muted playsinline autoplay aria-label="Khung ngắm bài làm"></video>
        <button type="button" data-snap class="photo-primary">Chụp trang này</button>
      </div>
      <div data-preview hidden>
        <img alt="Ảnh bài làm chuẩn bị gửi" class="photo-preview">
        <p>Bấm <strong>Đọc chữ từ ảnh</strong> để gửi ảnh này tới dịch vụ AI.</p>
        <button type="button" data-read>Đọc chữ từ ảnh</button>
      </div>
      <p class="photo-status" role="status" aria-live="polite"></p>
      <div data-review hidden>
        <label>Kiểm tra và sửa chữ trước khi chèn<textarea rows="5"></textarea></label>
        <p class="photo-limit"></p>
        <button type="button" data-insert class="photo-primary">Chèn vào bài</button>
      </div>`;
    const find = s => dialog.querySelector(s);
    const preview = find("[data-preview]"), review = find("[data-review]");
    const read = find("[data-read]"), insert = find("[data-insert]"), edit = find("textarea");
    const status = find(".photo-status"), img = find("img");
    const video = find("video"), camera = find("[data-camera]"), finder = find("[data-viewfinder]");
    const native = find("[data-native]"), capture = find("[data-capture]");
    const label = field.getAttribute("aria-label") || field.labels?.[0]?.textContent.trim();
    find(".photo-field").textContent = label || "Bài làm của em";
    let version = 0, photo = "", request, stream;
    function stopCamera() {
      stream?.getTracks().forEach(track => track.stop());
      stream = null;
      video.srcObject = null;
      finder.hidden = true; camera.disabled = false;
    }
    function dismiss() {
      if (dialog.open) dialog.close();
    }
    const observer = new MutationObserver(() => {
      if (!field.isConnected || field.closest("[hidden]")) dismiss();
    });
    dialog.addEventListener("close", () => {
      version++;
      request?.abort();
      stopCamera();
      observer.disconnect();
      window.removeEventListener("pagehide", dismiss);
      document.removeEventListener("visibilitychange", pauseCamera);
      dialog.remove();
    }, {once:true});
    find("[data-close]").onclick = dismiss;
    function resetPhoto() {
      version++;
      request?.abort();
      stopCamera();
      photo = ""; img.removeAttribute("src"); edit.value = "";
      preview.hidden = review.hidden = native.hidden = true;
      read.hidden = false; read.disabled = true;
      return version;
    }
    function showPhoto(jpeg) {
      photo = img.src = jpeg;
      preview.hidden = false; read.disabled = false;
      status.textContent = ""; read.focus();
    }
    function pauseCamera() {
      if (document.hidden && camera.disabled) {
        resetPhoto();
        status.textContent = "Camera đã tắt. Khi sẵn sàng, em bấm Chụp bài để mở lại.";
      }
    }
    camera.onclick = async () => {
      if (!navigator.mediaDevices?.getUserMedia) { capture.click(); return; }
      const current = resetPhoto();
      camera.disabled = true;
      status.textContent = "Cho phép dùng camera để chụp phần bài làm.";
      try {
        const media = await navigator.mediaDevices.getUserMedia({
          audio:false, video:{facingMode:{ideal:"environment"}, width:{ideal:2048}, height:{ideal:1536}}
        });
        if (!dialog.open || current !== version) { media.getTracks().forEach(track => track.stop()); return; }
        stream = media;
        finder.hidden = false;
        video.srcObject = media;
        await video.play();
        if (!dialog.open || current !== version) return;
        status.textContent = ""; find("[data-snap]").focus();
      } catch {
        if (!dialog.open || current !== version) return;
        stopCamera(); native.hidden = false;
        status.textContent = "Chưa mở được camera trong trang. Em có thể mở camera của thiết bị hoặc chọn ảnh có sẵn.";
      }
    };
    find("[data-snap]").onclick = () => {
      try {
        const jpeg = compress(video, video.videoWidth, video.videoHeight);
        stopCamera(); showPhoto(jpeg);
      } catch (error) { status.textContent = error.message; }
    };
    native.onclick = () => capture.click();
    find("[data-album]").onclick = () => {
      if (camera.disabled) { resetPhoto(); status.textContent = ""; }
      find("[data-file]").click();
    };
    for (const input of [capture, find("[data-file]")]) {
      input.onchange = async () => {
        const file = input.files[0];
        input.value = "";
        if (!file) return;
        const current = resetPhoto();
        status.textContent = "Đang chuẩn bị ảnh…";
        try {
          const jpeg = await preparePhoto(file);
          if (!dialog.open || current !== version) return;
          showPhoto(jpeg);
        } catch (error) {
          if (dialog.open && current === version) status.textContent = error.message;
        }
      };
    }
    function insertionText() {
      return field.tagName === "INPUT" ? edit.value.replace(/\r?\n/g, " ") : edit.value;
    }
    function checkLength() {
      const text = insertionText(), excess = field.value.length + text.length - field.maxLength;
      const tooLong = field.maxLength >= 0 && excess > 0;
      find(".photo-limit").textContent = tooLong ? "Em hãy rút ngắn bản chép thêm " + excess + " ký tự để vừa ô này." : "";
      insert.disabled = !text.trim() || tooLong;
    }
    edit.oninput = checkLength;
    read.onclick = async () => {
      if (!photo || read.disabled) return;
      const current = version, controller = new AbortController();
      request = controller;
      const timeout = setTimeout(() => controller.abort(), 95000);
      read.disabled = true;
      status.textContent = "Đang đọc chữ trong ảnh…";
      try {
        const text = await K12Assessment.transcribe(photo, controller.signal);
        if (!dialog.open || current !== version || !field.isConnected) return;
        if (!text.trim()) {
          status.textContent = "Chưa thấy chữ. Em hãy chụp gần hơn hoặc chọn ảnh khác.";
          return;
        }
        edit.value = text;
        review.hidden = false; read.hidden = true;
        checkLength();
        status.textContent = "Đã đọc xong. Em hãy đối chiếu bản chép với ảnh.";
        review.scrollIntoView({block:"nearest"});
      } catch (error) {
        if (dialog.open && current === version) status.textContent = controller.signal.aborted
          ? "Đã hết thời gian chờ. Em có thể bấm đọc lại ảnh này."
          : error instanceof TypeError ? "Chưa kết nối được dịch vụ. Em có thể đọc lại ảnh khi có mạng." : error.message;
      } finally {
        clearTimeout(timeout);
        if (current === version) { request = null; read.disabled = false; }
      }
    };
    insert.onclick = () => {
      checkLength();
      if (insert.disabled || !field.isConnected || field.readOnly || field.disabled) return;
      const pos = field.value === original ? cursor : field.value.length;
      field.setRangeText(insertionText(), pos, pos, "end");
      field.dispatchEvent(new Event("input", {bubbles:true}));
      dismiss();
      field.focus();
    };
    document.body.append(dialog);
    dialog.showModal();
    find("[data-camera]").focus();
    observer.observe(document.body, {childList:true, subtree:true, attributes:true, attributeFilter:["hidden"]});
    window.addEventListener("pagehide", dismiss);
    document.addEventListener("visibilitychange", pauseCamera);
  }

  function buttonFor(getField) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "photo-entry";
    button.textContent = "📷 Nhập từ ảnh";
    button.setAttribute("aria-haspopup","dialog");
    button.onclick = () => open(getField());
    return button;
  }
  function attach(field) {
    (field.closest("label") || field).after(buttonFor(() => field));
  }
  return {attach, buttonFor};
})();
