// =====================================================================
// content.js — ЛАБ. 15, задания 04–07
// Загружает ТРИ локальных JSON-файла (проекты, услуги, отзывы) и показывает
// состояния Loading / Error / Empty / Success + кнопку «Повторить».
// =====================================================================
import {loadJSON} from "./api.js";
import {setProjects} from "./projects.js";
import {setServices} from "./services.js";
import {setReviews, stopAutoSlider} from "./reviews.js";

function getSectionView(prefix) {
    return {
        status: document.querySelector("#" + prefix + "-status"),
        retry: document.querySelector("#" + prefix + "-retry"),
        content: document.querySelector("#" + prefix + "-content")
    };
}

function showState(view, state, message = "") {
    const {status, retry, content} = view;
    status.hidden = state === "success";
    status.textContent = state === "success" ? "" : message;
    status.dataset.state = state;
    retry.hidden = state !== "error";
    content.hidden = state !== "success";
}

// У каждого раздела — свой статус, свой контейнер и своя кнопка «Повторить»
const sections = {
    projects: {view: getSectionView("projects"), emptyText: "Нет проектов"},
    services: {view: getSectionView("services"), emptyText: "Нет услуг"},
    reviews: {view: getSectionView("reviews"), emptyText: "Нет отзывов"}
};

// ---------- Задание 04. Параллельная загрузка ----------
// Promise.all запускает все три запроса одновременно и возвращает массивы
// В ТОМ ЖЕ порядке, в каком мы их перечислили. Если упадёт хотя бы один — упадёт весь Promise.all.
export function loadContent() {
    return Promise.all([
        loadJSON("projects.json"),
        loadJSON("services.json"),
        loadJSON("reviews.json")
    ]);
}

// ---------- Задание 05 + 06. Рендер и показ нужного состояния ----------
function renderContent([projects, services, reviews]) {
    // Передаём данные существующим модулям: они обновляют свои массивы и рисуют карточки
    setProjects(projects);
    setServices(services);
    setReviews(reviews);

    const loaded = {projects, services, reviews};
    for (const [name, section] of Object.entries(sections)) {
        // Пустой массив — это НЕ ошибка, а отдельное состояние Empty
        if (loaded[name].length === 0) {
            showState(section.view, "empty", section.emptyText);
        } else {
            showState(section.view, "success");
        }
    }
}

function showAll(state, message) {
    for (const section of Object.values(sections)) {
        showState(section.view, state, message);
    }
}

// ---------- Задание 07. Повторная загрузка ----------
let loading = false; // флаг: пока идёт загрузка, новые запросы не создаются

const retryButtons = document.querySelectorAll('[data-retry="content"]');

function setRetryDisabled(disabled) {
    retryButtons.forEach((button) => {
        button.disabled = disabled;
    });
}

export async function reload() {
    if (loading) return;           // повторный клик во время загрузки ничего не делает
    loading = true;
    setRetryDisabled(true);

    try {
        showAll("loading", "Загрузка...");
        const data = await loadContent();
        renderContent(data);
    } catch (err) {
        // При ошибке контент скрыт, виден текст ошибки и кнопка «Повторить»
        stopAutoSlider();
        showAll("error", "Ошибка загрузки: " + err.message);
        console.error("Не удалось загрузить данные сайта:", err);
    } finally {
        loading = false;
        setRetryDisabled(false);
    }
}

// Один обработчик click на все кнопки «Повторить» (модуль выполняется один раз — дублей нет).
// Начальный вызов reload() делает main.js, а не этот файл.
retryButtons.forEach((button) => button.addEventListener("click", reload));
