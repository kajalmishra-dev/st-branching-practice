/* KAJAL - feature/dark-mode: switch and remember the selected theme. */
(function () {
  const KEY = "momentum.theme.v1";
  const button = document.getElementById("themeToggle");
  const icon = document.getElementById("themeIcon");
  const saved = localStorage.getItem(KEY);
  if (saved === "dark") document.body.classList.add("dark-theme");

  function syncIcon() {
    const dark = document.body.classList.contains("dark-theme");
    icon.textContent = dark ? "☀" : "◐";
    button.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  }
  button.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    localStorage.setItem(KEY, document.body.classList.contains("dark-theme") ? "dark" : "light");
    syncIcon();
  });
  syncIcon();
})();
