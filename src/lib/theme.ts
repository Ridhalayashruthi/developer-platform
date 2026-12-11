// Run before the first paint so saved preferences don't flash the other palette.
export const themeStorageKey = "devtoolkit-theme";
export const defaultTheme: "light" | "dark" = "light";

export const themeInitScript = `(() => {
  let saved;
  try { saved = localStorage.getItem(${JSON.stringify(themeStorageKey)}); } catch {}
  document.documentElement.dataset.theme =
    saved === "light" || saved === "dark" ? saved : ${JSON.stringify(defaultTheme)};
})();`;
