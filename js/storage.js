// storage.js — вся работа с localStorage в одном месте (лаб. №15, задание 11).
// Раньше ключи и JSON.parse были разбросаны по script.js, теперь — здесь.

export const KEYS = {
    THEME: "growing_theme",
    FILTERS: "growing_filters",
    FAVORITES: "growing_favorites",
    DRAFT: "growing_form_draft"
};

// Читаем строку. Если localStorage недоступен (например, режим инкогнито) — возвращаем null.
export function readText(key) {
    try {
        return localStorage.getItem(key);
    } catch (err) {
        console.warn("localStorage недоступен:", err);
        return null;
    }
}

export function writeText(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (err) {
        console.warn("Не удалось сохранить в localStorage:", err);
    }
}

export function remove(key) {
    try {
        localStorage.removeItem(key);
    } catch (err) {
        console.warn("Не удалось удалить из localStorage:", err);
    }
}

// Читаем JSON; при пустом значении или битом JSON возвращаем fallback.
export function readJSON(key, fallback) {
    const raw = readText(key);
    if (raw === null) return fallback;
    try {
        return JSON.parse(raw);
    } catch (err) {
        console.warn("Повреждённые данные в localStorage:", key, err);
        return fallback;
    }
}

export function writeJSON(key, value) {
    writeText(key, JSON.stringify(value));
}
