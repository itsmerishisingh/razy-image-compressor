// Pure sizing/formatting logic for the Image Compressor.
// Works in the browser (window.ImageLogic) and in Node tests (module.exports).
(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.ImageLogic = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // Scale (width, height) down so the longest side is at most maxSide.
  // Never upscales. Returns integer dimensions, minimum 1px.
  function calcResize(width, height, maxSide) {
    const w = Math.max(1, Math.round(width));
    const h = Math.max(1, Math.round(height));
    const limit = Number(maxSide);
    if (!limit || limit <= 0 || Math.max(w, h) <= limit) return { width: w, height: h };
    const scale = limit / Math.max(w, h);
    return {
      width: Math.max(1, Math.round(w * scale)),
      height: Math.max(1, Math.round(h * scale)),
    };
  }

  function clampQuality(quality) {
    const q = Number(quality);
    if (Number.isNaN(q)) return 0.8;
    return Math.min(1, Math.max(0.1, q));
  }

  function formatBytes(bytes) {
    const n = Number(bytes);
    if (!n || n <= 0) return "0 B";
    const units = ["B", "KB", "MB", "GB"];
    const i = Math.min(units.length - 1, Math.floor(Math.log(n) / Math.log(1024)));
    const value = n / Math.pow(1024, i);
    return (i === 0 ? String(Math.round(value)) : value.toFixed(1)) + " " + units[i];
  }

  // Percentage saved; negative when the output grew.
  function savingsPercent(originalBytes, outputBytes) {
    if (!originalBytes || originalBytes <= 0) return 0;
    return Math.round((1 - outputBytes / originalBytes) * 100);
  }

  function extensionFor(mimeType) {
    switch (mimeType) {
      case "image/jpeg": return "jpg";
      case "image/png": return "png";
      case "image/webp": return "webp";
      default: return "img";
    }
  }

  function outputName(originalName, mimeType) {
    const base = String(originalName || "image").replace(/\.[^.]+$/, "") || "image";
    return base + "-compressed." + extensionFor(mimeType);
  }

  function isSupportedImage(file) {
    return Boolean(file) && typeof file.type === "string" && file.type.startsWith("image/");
  }

  return { calcResize, clampQuality, formatBytes, savingsPercent, extensionFor, outputName, isSupportedImage };
});
