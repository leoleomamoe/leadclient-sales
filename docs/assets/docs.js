(function () {
  const root = document.documentElement;
  const stored = localStorage.getItem("lc-theme");
  if (stored === "light" || stored === "dark") root.dataset.theme = stored;

  function currentTheme() {
    if (root.dataset.theme === "light" || root.dataset.theme === "dark") return root.dataset.theme;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function syncButton() {
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.textContent = next === "dark" ? "Dark mode" : "Light mode";
      btn.setAttribute("aria-label", "Switch to " + next + " mode");
    });
  }

  document.addEventListener("click", function (event) {
    const toggle = event.target.closest("[data-theme-toggle]");
    if (toggle) {
      const next = currentTheme() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      localStorage.setItem("lc-theme", next);
      syncButton();
    }
    const printBtn = event.target.closest("[data-print]");
    if (printBtn) window.print();
  });

  syncButton();
})();
