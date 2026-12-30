// Picks the theme before first paint, so a saved choice never flashes the other one.
(() => {
  let t;
  try { t = JSON.parse(localStorage.getItem("tt-theme")); } catch { /* private mode */ }
  document.documentElement.dataset.theme =
    t === "dark" || t === "light" ? t : matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
})();
