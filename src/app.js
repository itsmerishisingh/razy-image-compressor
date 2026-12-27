(function () {
  "use strict";
  const L = window.ImageLogic;
  const drop = document.getElementById("drop");
  const fileInput = document.getElementById("file");
  const errorEl = document.getElementById("error");
  const controls = document.getElementById("controls");
  const quality = document.getElementById("quality");
  const qualityValue = document.getElementById("quality-value");
  const maxSide = document.getElementById("max-side");
  const format = document.getElementById("format");
  const resultEl = document.getElementById("result");

  let currentFile = null;
  let currentImage = null;
  let objectUrls = [];

  function trackUrl(url) {
    objectUrls.push(url);
    return url;
  }
  function clearUrls() {
    objectUrls.forEach((u) => URL.revokeObjectURL(u));
    objectUrls = [];
  }

  quality.addEventListener("input", () => {
    qualityValue.textContent = quality.value + "%";
  });

  drop.addEventListener("click", () => fileInput.click());
  drop.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") fileInput.click();
  });
  ["dragover", "dragenter"].forEach((name) =>
    drop.addEventListener(name, (e) => {
      e.preventDefault();
      drop.classList.add("over");
    })
  );
  ["dragleave", "drop"].forEach((name) =>
    drop.addEventListener(name, (e) => {
      e.preventDefault();
      drop.classList.remove("over");
    })
  );
  drop.addEventListener("drop", (e) => {
    const file = e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) loadFile(file);
  });
  fileInput.addEventListener("change", () => {
    if (fileInput.files[0]) loadFile(fileInput.files[0]);
  });

  function loadFile(file) {
    if (!L.isSupportedImage(file)) {
      errorEl.textContent = "Please choose an image file (JPG, PNG or WebP).";
      return;
    }
    errorEl.textContent = "";
    clearUrls();
    resultEl.classList.add("hidden");
    const url = trackUrl(URL.createObjectURL(file));
    const img = new Image();
    img.onload = () => {
      currentFile = file;
      currentImage = img;
      document.getElementById("before-img").src = url;
      document.getElementById("before-meta").textContent =
        img.naturalWidth + "×" + img.naturalHeight + " · " + L.formatBytes(file.size);
      controls.classList.remove("hidden");
    };
    img.onerror = () => {
      errorEl.textContent = "That image could not be read. Try another file.";
    };
    img.src = url;
  }

  document.getElementById("compress").addEventListener("click", () => {
    if (!currentFile || !currentImage) return;
    const mime = format.value;
    const dims = L.calcResize(currentImage.naturalWidth, currentImage.naturalHeight, Number(maxSide.value));
    const canvas = document.createElement("canvas");
    canvas.width = dims.width;
    canvas.height = dims.height;
    const ctx = canvas.getContext("2d");
    if (mime === "image/jpeg") {
      ctx.fillStyle = "#ffffff"; // JPG has no transparency
      ctx.fillRect(0, 0, dims.width, dims.height);
    }
    ctx.drawImage(currentImage, 0, 0, dims.width, dims.height);
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          errorEl.textContent = "Compression failed in this browser. Try JPG format.";
          return;
        }
        errorEl.textContent = "";
        const url = trackUrl(URL.createObjectURL(blob));
        document.getElementById("after-img").src = url;
        document.getElementById("after-meta").textContent =
          dims.width + "×" + dims.height + " · " + L.formatBytes(blob.size);
        const saved = L.savingsPercent(currentFile.size, blob.size);
        document.getElementById("savings").textContent =
          saved > 0
            ? "Saved " + saved + "% — " + L.formatBytes(currentFile.size) + " → " + L.formatBytes(blob.size)
            : "Output is not smaller (" + L.formatBytes(blob.size) + "). Try lower quality or a smaller max size.";
        const download = document.getElementById("download");
        download.href = url;
        download.download = L.outputName(currentFile.name, mime);
        resultEl.classList.remove("hidden");
      },
      mime,
      L.clampQuality(Number(quality.value) / 100)
    );
  });
})();
