// theme.js — светлая / тёмная тема с сохранением выбора (лабораторные №9 и №14)
import {KEYS, readText, writeText} from "./storage.js";

export function initTheme() {
    const themeBtn = document.querySelector("#theme-toggle");

    function updateThemeButton() {
        const isDark = document.body.classList.contains("dark");
        themeBtn.textContent = isDark ? "☀" : "☾";
        themeBtn.setAttribute("aria-label", isDark ? "Переключить на светлую тему" : "Переключить на тёмную тему");
        themeBtn.setAttribute("aria-pressed", String(isDark));
    }

    // Восстанавливаем тему при загрузке страницы
    if (readText(KEYS.THEME) === "dark") {
        document.body.classList.add("dark");
    }
    updateThemeButton();

    themeBtn.addEventListener("click", () => {
        const isDark = document.body.classList.toggle("dark");
        writeText(KEYS.THEME, isDark ? "dark" : "light");
        updateThemeButton();
    });
}
