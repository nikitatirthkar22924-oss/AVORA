
/* =====================================
   AVORA - THEME SWITCHER
===================================== */

"use strict";

const AVORATheme = {

    // Apply selected theme
    apply: function (theme) {

        if (theme === "light") {
            document.body.classList.add("light-theme");
        } else {
            document.body.classList.remove("light-theme");
        }

        this.updateButtons(theme);
    },

    // Update theme button icon
    updateButtons: function (theme) {

        const buttons = document.querySelectorAll(
            "#themeToggle, .theme-toggle"
        );

        buttons.forEach(button => {

            button.textContent =
                theme === "light" ? "☾" : "☼";

            button.setAttribute(
                "aria-label",
                theme === "light"
                    ? "Switch to dark mode"
                    : "Switch to light mode"
            );
        });
    },

    // Toggle theme
    toggle: function () {

        const isLight =
            document.body.classList.contains("light-theme");

        const newTheme = isLight ? "dark" : "light";

        localStorage.setItem("avoraTheme", newTheme);

        this.apply(newTheme);
    },

    // Load saved theme
    init: function () {

        const savedTheme =
            localStorage.getItem("avoraTheme") || "dark";

        this.apply(savedTheme);

        document.querySelectorAll(
            "#themeToggle, .theme-toggle"
        ).forEach(button => {

            button.addEventListener("click", () => {
                this.toggle();
            });

        });
    }
};

// Global access
window.AVORATheme = AVORATheme;

// Initialize theme
document.addEventListener("DOMContentLoaded", () => {
    AVORATheme.init();
});
