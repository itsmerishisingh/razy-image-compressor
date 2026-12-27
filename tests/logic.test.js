const { test } = require("node:test");
const assert = require("node:assert/strict");
const L = require("../src/logic.js");

test("calcResize scales the longest side down, keeping ratio", () => {
  assert.deepEqual(L.calcResize(4000, 3000, 1920), { width: 1920, height: 1440 });
  assert.deepEqual(L.calcResize(1000, 2000, 500), { width: 250, height: 500 });
});

test("calcResize never upscales and handles no limit", () => {
  assert.deepEqual(L.calcResize(800, 600, 1920), { width: 800, height: 600 });
  assert.deepEqual(L.calcResize(800, 600, 0), { width: 800, height: 600 });
  assert.deepEqual(L.calcResize(800, 600, null), { width: 800, height: 600 });
});

test("calcResize keeps at least 1px on extreme ratios", () => {
  const r = L.calcResize(10000, 10, 100);
  assert.equal(r.width, 100);
  assert.ok(r.height >= 1);
});

test("clampQuality bounds quality to 0.1–1 with a safe default", () => {
  assert.equal(L.clampQuality(0.75), 0.75);
  assert.equal(L.clampQuality(2), 1);
  assert.equal(L.clampQuality(0), 0.1);
  assert.equal(L.clampQuality("abc"), 0.8);
});

test("formatBytes uses human units", () => {
  assert.equal(L.formatBytes(0), "0 B");
  assert.equal(L.formatBytes(512), "512 B");
  assert.equal(L.formatBytes(1536), "1.5 KB");
  assert.equal(L.formatBytes(5 * 1024 * 1024), "5.0 MB");
});

test("savingsPercent reports saved and grown sizes", () => {
  assert.equal(L.savingsPercent(1000, 250), 75);
  assert.equal(L.savingsPercent(1000, 1200), -20);
  assert.equal(L.savingsPercent(0, 100), 0);
});

test("outputName swaps extension and adds suffix", () => {
  assert.equal(L.outputName("photo.PNG", "image/jpeg"), "photo-compressed.jpg");
  assert.equal(L.outputName("my pic", "image/webp"), "my pic-compressed.webp");
  assert.equal(L.outputName("", "image/png"), "image-compressed.png");
});

test("isSupportedImage accepts images only", () => {
  assert.equal(L.isSupportedImage({ type: "image/png" }), true);
  assert.equal(L.isSupportedImage({ type: "application/pdf" }), false);
  assert.equal(L.isSupportedImage(null), false);
});
