(function () {
  const key = "portfolio-theme";
  const preference = window.matchMedia("(prefers-color-scheme: dark)");

  function savedTheme() {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    document.querySelectorAll(".theme-toggle").forEach((button) => {
      const dark = theme === "dark";
      button.innerHTML = dark
        ? '<span aria-hidden="true">☀</span> Light mode'
        : '<span aria-hidden="true">☾</span> Dark mode';
    });
  }

  const stored = savedTheme();
  applyTheme(stored === "light" || stored === "dark" ? stored : preference.matches ? "dark" : "light");

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".theme-toggle").forEach((button) => {
      button.addEventListener("click", () => {
        const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        try {
          localStorage.setItem(key, next);
        } catch {
          // The toggle still works when browser storage is unavailable.
        }
        applyTheme(next);
      });
    });
    applyTheme(document.documentElement.dataset.theme);
    document.querySelectorAll("[data-year]").forEach((el) => {
      el.textContent = String(new Date().getFullYear());
    });
  });

  preference.addEventListener("change", (event) => {
    if (!savedTheme()) applyTheme(event.matches ? "dark" : "light");
  });
})();
