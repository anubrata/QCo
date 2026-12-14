// QCo: light or dark colours, or Auto to follow the computer's setting. Remembered in this browser.
// Loaded in <head>, before the page is drawn, so it never flashes the wrong colours.
(() => {
  const KEY = "theme";
  const MODES = ["auto", "light", "dark"];
  const LABELS = { auto: "Theme: Auto", light: "Theme: Light", dark: "Theme: Dark" };
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  let mode = "auto";
  try { if (MODES.includes(localStorage.getItem(KEY))) mode = localStorage.getItem(KEY); } catch {}

  function apply() {
    const dark = mode === "dark" || (mode === "auto" && system.matches);
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    document.querySelectorAll(".themeBtn").forEach((b) => { b.textContent = LABELS[mode]; });
  }

  function next() {
    mode = MODES[(MODES.indexOf(mode) + 1) % MODES.length];
    try { if (mode === "auto") localStorage.removeItem(KEY); else localStorage.setItem(KEY, mode); } catch {}
    apply();
  }

  apply();
  system.addEventListener("change", apply);  // Auto follows the computer while QCo is open
  window.addEventListener("storage", (e) => {  // another QCo tab changed it
    if (e.key !== KEY) return;
    mode = MODES.includes(e.newValue) ? e.newValue : "auto";
    apply();
  });
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".themeBtn").forEach((b) => { b.addEventListener("click", next); });
    apply();
  });
})();
