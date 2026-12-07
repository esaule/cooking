(function () {
  "use strict";

  function addThemeToggle() {
    var nav = document.querySelector(".site-nav");
    if (!nav) return;

    var button = document.createElement("button");
    button.className = "theme-toggle";
    button.type = "button";
    button.setAttribute("aria-label", "Switch color theme");

    function updateButton() {
      var isDark = document.documentElement.dataset.theme !== "light";
      button.textContent = isDark ? "☀ Light" : "☾ Dark";
    }

    button.addEventListener("click", function () {
      var nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
      document.documentElement.dataset.theme = nextTheme;
      localStorage.setItem("recipe-theme", nextTheme);
      updateButton();
    });

    nav.appendChild(button);
    updateButton();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addThemeToggle);
  } else {
    addThemeToggle();
  }
})();
