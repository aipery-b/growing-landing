// projects.js — портфолио: карточки, поиск, фильтры, сортировка, избранное, «Показать ещё»
// (лабораторные №12–14; данные теперь приходят из data/projects.json — лаб. №15)
import {KEYS, readJSON, writeJSON} from "./storage.js";
function debounce(fn, delay = 300) {
    let timerId = null;
    return (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
}


// ---------- Состояние ----------
// ВАЖНО (лаб. 15): массив projects существует ТОЛЬКО здесь, в одном экземпляре.
// Все функции фильтрации работают именно с ним. Заполняет его setProjects() — в конце файла.
let projects = [];

// Фильтры восстанавливаются из localStorage при загрузке модуля, то есть ДО первого рендера
const savedFilters = readJSON(KEYS.FILTERS, {});
let favorites = readJSON(KEYS.FAVORITES, []);

let query = "";
let category = savedFilters.category || "all";
let technology = savedFilters.technology || "all";
let sortBy = savedFilters.sortBy || "default";
let limit = 4;

// ---------- Элементы страницы ----------
const favCountEl = document.getElementById("fav-count");
const projectsList = document.getElementById("projects-list");
const categoryButtons = document.querySelectorAll(".category");
const searchInput = document.getElementById("project-search");
const clearSearchBtn = document.getElementById("clear-search");
const techSelect = document.getElementById("tech");
const sortSelect = document.getElementById("sort");
const countEl = document.getElementById("count");
const totalEl = document.getElementById("total");
const visibleCountEl = document.getElementById("visible-count");
const emptyState = document.getElementById("empty-state");
const showMoreBtn = document.getElementById("show-more");

function saveFilters() {
    writeJSON(KEYS.FILTERS, {category, technology, sortBy});
}

// ---------- Избранное (лаб. 14) ----------
function updateFavoritesCounter() {
    if (favCountEl) {
        favCountEl.textContent = favorites.length;
    }
}

function toggleFavorite(projectId) {
    if (favorites.includes(projectId)) {
        favorites = favorites.filter((id) => id !== projectId);
    } else {
        favorites.push(projectId);
    }
    writeJSON(KEYS.FAVORITES, favorites);
    updateFavoritesCounter();
    updateProjects();
}

// ---------- Карточка проекта (лаб. 12, задание 07) ----------
function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const img = document.createElement("img");
    img.classList.add("project-card__image");
    img.src = project.image;
    img.alt = "Превью проекта " + project.title;

    const body = document.createElement("div");
    body.classList.add("project-card__body");

    const top = document.createElement("div");
    top.classList.add("project-card__top");

    const title = document.createElement("h3");
    title.classList.add("project-card__title");
    title.textContent = project.title;

    const year = document.createElement("span");
    year.classList.add("project-card__year");
    year.textContent = project.year;

    top.appendChild(title);
    top.appendChild(year);

    const desc = document.createElement("p");
    desc.classList.add("project-card__desc");
    desc.textContent = project.description;

    const techList = document.createElement("div");
    techList.classList.add("project-card__techs");
    project.technologies.forEach((tech) => {
        const tag = document.createElement("span");
        tag.classList.add("tech-tag");
        tag.textContent = tech;
        techList.appendChild(tag);
    });

    const rating = document.createElement("div");
    rating.classList.add("project-card__rating");
    rating.textContent = "★".repeat(project.rating) + "☆".repeat(5 - project.rating);
    rating.setAttribute("aria-label", "Рейтинг " + project.rating + " из 5");

    body.appendChild(top);
    body.appendChild(desc);
    body.appendChild(techList);
    body.appendChild(rating);

    card.appendChild(img);
    card.appendChild(body);

    // Кнопка «Избранное»
    const favBtn = document.createElement("button");
    favBtn.type = "button";
    favBtn.classList.add("fav-btn");
    const isFav = favorites.includes(project.id);
    favBtn.classList.toggle("active", isFav);
    favBtn.textContent = isFav ? "★" : "☆";
    favBtn.setAttribute("aria-label", isFav ? "Убрать из избранного" : "Добавить в избранное");
    favBtn.setAttribute("aria-pressed", String(isFav));
    favBtn.addEventListener("click", () => toggleFavorite(project.id));

    card.appendChild(favBtn);

    return card;
}

// ---------- Рендер (лаб. 12, задание 08) ----------
function renderProjects(projectList, limit = 4) {
    projectsList.textContent = "";

    projectList.slice(0, limit).forEach((project) => {
        projectsList.appendChild(createProjectCard(project));
    });
}

// ---------- Фильтры и сортировка (лаб. 12, задания 09–11) ----------
function filterProjects(projectList, category = "all") {
    if (category === "all") {
        return projectList;
    }
    if (category === "favorites") {
        return projectList.filter((project) => favorites.includes(project.id));
    }
    return projectList.filter((project) => project.category === category);
}

function filterByTechnology(projectList, technology = "all") {
    if (technology === "all") {
        return projectList;
    }
    return projectList.filter((project) => project.technologies.includes(technology));
}

function sortProjects(projectList, sortBy = "default") {
    const result = [...projectList]; // копия: исходный массив не меняем

    switch (sortBy) {
        case "name-asc":
            result.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case "name-desc":
            result.sort((a, b) => b.title.localeCompare(a.title));
            break;
        case "rating-desc":
            result.sort((a, b) => b.rating - a.rating);
            break;
        case "year-desc":
            result.sort((a, b) => b.year - a.year);
            break;
        default:
            break;
    }

    return result;
}

// ---------- Поиск (лаб. 13) ----------
function searchProjects(projectList, query = "") {
    query = query.trim().toLowerCase();

    return projectList.filter((project) =>
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(query))
    );
}

// ---------- Счётчик и Empty State (лаб. 12, задание 14) ----------
function updateCounter(count) {
    countEl.textContent = count;
    totalEl.textContent = projects.length;
    visibleCountEl.textContent = Math.min(count, limit);
}

function updateEmptyState(projectList) {
    const isEmpty = projectList.length === 0;

    emptyState.classList.toggle("hidden", !isEmpty);
    showMoreBtn.classList.toggle("hidden", limit >= projectList.length);
}

// ---------- Главная функция: применяем все условия по цепочке ----------
function updateProjects() {
    let result = projects;                             // 1. берём все проекты

    result = searchProjects(result, query);            // 2. поиск по тексту
    result = filterProjects(result, category);         // 3. по категории
    result = filterByTechnology(result, technology);   // 4. по технологии
    result = sortProjects(result, sortBy);             // 5. сортировка

    renderProjects(result, limit);                     // 6. рисуем карточки
    updateCounter(result.length);                      // 7. обновляем счётчик
    updateEmptyState(result);                          // 8. пустое состояние и кнопка
}

function showMore() {
    limit += 4;
    updateProjects();
}

// Навешиваем обработчики ОДИН раз и восстанавливаем фильтры в интерфейсе (вызывается из main.js
// до загрузки данных — поэтому первый рендер уже идёт с сохранёнными фильтрами)
export function initProjects() {
    const handleSearchDebounced = debounce(() => {
        query = searchInput.value;
        limit = 4;
        updateProjects();
    }, 300);

    searchInput.addEventListener("input", handleSearchDebounced);

    clearSearchBtn.addEventListener("click", () => {
        searchInput.value = "";
        query = "";
        limit = 4;
        updateProjects();
        searchInput.focus();
    });

    categoryButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            categoryButtons.forEach((other) => other.classList.remove("active"));
            btn.classList.add("active");

            category = btn.dataset.category;
            limit = 4;
            saveFilters();
            updateProjects();
        });
    });

    techSelect.addEventListener("change", () => {
        technology = techSelect.value;
        limit = 4;
        saveFilters();
        updateProjects();
    });

    sortSelect.addEventListener("change", () => {
        sortBy = sortSelect.value;
        limit = 4;
        saveFilters();
        updateProjects();
    });

    showMoreBtn.addEventListener("click", showMore);

    // Показываем в интерфейсе сохранённые фильтры
    categoryButtons.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.category === category);
    });
    techSelect.value = technology;
    sortSelect.value = sortBy;
    updateFavoritesCounter();
}

// ======================= ЛАБ. 15 =======================
// Задание 05. Данные пришли из projects.json -> сохраняем в тот же массив projects и рисуем.
export function setProjects(data) {
    projects = data;
    limit = 4;            // после новой загрузки начинаем с первых четырёх карточек
    updateProjects();     // существующий рендер: поиск + фильтры + сортировка + счётчик
}
