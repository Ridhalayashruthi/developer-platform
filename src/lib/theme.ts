// Run before the first paint so saved preferences don't flash the other palette.
export const themeStorageKey = "devtoolkit-theme";
export const themeInitScript = `(() => {
  let saved;
  try { saved = localStorage.getItem(${JSON.stringify(themeStorageKey)}); } catch {}
  document.documentElement.dataset.theme =
    saved === "light" || saved === "dark" ? saved :
    matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
})();`;
