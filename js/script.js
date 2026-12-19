
const developer = {
    name: "Айпери",
    position: "Frontend Developer",
    age: 17,
    projectCount: 8,
    monthsLearning: 10,
    isAvailable: true,
    contacts: {
        email: "bejsenalieva@email.com",
        phone: "+996 567 987 342",
        city: "Бишкек"
    }
};

console.log("Имя:", developer.name);
console.log("Профессия:", developer.position);

console.log(typeof developer.name);        // "string": имя — текст в кавычках
console.log(typeof developer.age);         // "number": возраст — число без кавычек
console.log(typeof developer.projectCount); // "number": количество проектов — число
console.log(typeof developer.isAvailable);  // "boolean": значение только true или false

console.log("Email:", developer.contacts.email);
console.log("Телефон:", developer.contacts.phone);
console.log("Город:", developer.contacts.city);

console.log(developer["name"]);
console.log(developer["contacts"]["city"]);

console.log("Прежняя профессия:", developer["position"]);
developer["position"] = "JavaScript Developer";
developer["projectCount"] = developer["projectCount"] + 1;
developer["monthsLearning"] = developer["monthsLearning"] + 2;
console.log("Новая профессия:", developer["position"]);
console.log("Новое количество проектов:", developer["projectCount"]);
console.log("Новое количество месяцев:", developer["monthsLearning"]);

developer.status = "Учусь и работаю";
developer.contacts["telegram"] = "@student_demo";
console.log(developer.status);
console.log(developer.contacts["telegram"]);

console.log("name" in developer);          // true
console.log("portfolioUrl" in developer);   // false
console.log("contacts" in developer);       // true
console.log("email" in developer.contacts); // true

developer.middleName = undefined;
developer.contacts.telegram = null;
console.log("middleName" in developer);            // true: ключ есть
console.log("telegram" in developer.contacts);      // true: ключ есть
console.log(developer.middleName === undefined);    // true
console.log(developer.contacts.telegram === null);  // true

developer.tempNote = "Временная заметка";
delete developer.tempNote;
console.log("tempNote" in developer); // false: ключа больше нет
console.log(developer.tempNote);      // undefined

document.querySelector("#developer-name").textContent = "Привет! Я " + developer.name + " 👋";

document.querySelector("#developer-position").textContent = developer.position;

document.querySelector("#developer-city").textContent = "Город: " + developer.contacts.city;
document.querySelector("#developer-email").textContent = "Email: " + developer.contacts.email;

document.querySelector("#stat-projects").textContent = developer.projectCount;
document.querySelector("#stat-experience").textContent = developer.monthsLearning;

if (developer.isAvailable === true) {
    document.querySelector("#developer-availability").textContent = "Открыт к новым проектам";
} else {
    document.querySelector("#developer-availability").textContent = "Сейчас не принимаю проекты";
}

// Лабораторная 9

developer.skills = ["HTML", "CSS", "JavaScript", "Git", "Figma"];
console.log(developer.skills);

console.log(developer.skills[0]);
console.log(developer.skills[2]);
console.log(developer.skills[developer.skills.length - 1]);

const oldSkill = developer.skills[2];
developer.skills[2] = "TypeScript";
console.log(oldSkill);
console.log(developer.skills[2]);
developer.skills[2] = "JavaScript";

document.querySelector("#skills-count").textContent = developer.skills.length;

developer.skills.push("React");
console.log(developer.skills.length);
console.log(developer.skills[developer.skills.length - 1]);

const removedSkill = developer.skills.pop();
console.log(removedSkill);
document.querySelector("#skills-count").textContent = developer.skills.length;

for (let i = 0; i < developer.skills.length; i++) {
    console.log(i, developer.skills[i]);
}

let j = 0;
while (j < developer.skills.length) {
    console.log(developer.skills[j]);
    j++;
}

for (const skill of developer.skills) {
    console.log(skill);
}

developer.services = [
    {icon: "◈", title: "Лендинги", value: "landing", description: "Современные одностраничные сайты с понятной структурой."},
    {icon: "▦", title: "Адаптивная вёрстка", value: "responsive", description: "Аккуратные интерфейсы для телефона, планшета и компьютера."},
    {icon: "⌘", title: "Интерактивность", value: "interactive", description: "Кнопки, формы и динамические элементы — скоро на JavaScript."}
];

console.log(developer.services[0].title);
console.log(developer.services.length);

developer.services.push({
    icon: "⚙",
    title: "Веб-приложения",
    value: "webapp",
    description: "Разработка интерактивных веб-приложений."
});

function sayHello() {
    console.log("Привет, Growing Landing!");
}

sayHello();
sayHello();

function greet(name) {
    console.log("Привет, " + name);
}

greet("Айбек");
greet("Алина");

function calculateTotal(price, quantity) {
    return price * quantity;
}

const total = calculateTotal(500, 3);
console.log(total);

function calculateDiscount(price, percent) {
    return price - price * percent / 100;
}

const finalPrice = calculateDiscount(1000, 15);
console.log(finalPrice);

function printNumber() {
    console.log(10);
}

function returnNumber() {
    return 10;
}

const a = printNumber();
const b = returnNumber();
console.log(a);
console.log(b);

function getDeveloperInfo() {
    const info = "Разработчик: " + developer.name;
    return info;
}

console.log(getDeveloperInfo());

const getProjectCount = function () {
    return developer.projectCount;
};

console.log(getProjectCount());

const getExperience = () => developer.monthsLearning;

console.log(getExperience());

function first() {
    return "JavaScript";
}

const second = function () {
    return "JavaScript";
};

const third = () => "JavaScript";

console.log(first(), second(), third());

function showSkills(skills) {
    console.log("Навыки разработчика:");
    for (let i = 0; i < skills.length; i++) {
        console.log(`- ${skills[i]}`);
    }
}

showSkills(developer.skills);

function createSkillTag(skill) {
    const span = document.createElement("span");
    span.classList.add("skill-tag");
    span.textContent = skill;
    return span;
}

function renderSkills(skills) {
    const container = document.querySelector("#skills-list");
    container.replaceChildren();

    for (let i = 0; i < skills.length; i++) {
        container.appendChild(createSkillTag(skills[i]));
    }
}

function createServiceCard(service, index) {
    const card = document.createElement("article");
    card.classList.add("service-card");

    const icon = document.createElement("span");
    icon.classList.add("service-icon");
    icon.textContent = service.icon;

    const number = document.createElement("span");
    number.classList.add("card-number");
    number.textContent = String(index + 1).padStart(2, "0");

    const title = document.createElement("h3");
    title.textContent = service.title;

    const desc = document.createElement("p");
    desc.textContent = service.description;

    // Лаб. 13, задание 14: кнопка «Заказать». В data-service лежит значение услуги,

    const orderBtn = document.createElement("button");
    orderBtn.type = "button";
    orderBtn.classList.add("order-btn");
    orderBtn.dataset.service = service.value;
    orderBtn.textContent = "Заказать";
    orderBtn.addEventListener("click", () => orderService(orderBtn));

    const arrow = document.createElement("span");
    arrow.classList.add("card-arrow");
    arrow.textContent = "↗";

    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(orderBtn);
    card.appendChild(arrow);

    return card;
}

function renderServices(services) {
    const container = document.querySelector("#services-list");
    container.replaceChildren();

    for (let i = 0; i < services.length; i++) {
        const card = createServiceCard(services[i], i);
        container.appendChild(card);
    }
}

if (developer.services.length === 3) {
    developer.services.push({
        icon: "⚙",
        title: "Веб-приложения",
        value: "webapp",
        description: "Разработка интерактивных веб-приложений."
    });
}

renderSkills(developer.skills);
renderServices(developer.services);

const oldTitle = developer.services[0].title;
developer.services[0].title = "Сайты-лендинги";
renderServices(developer.services);

developer.services[0].title = oldTitle;
renderServices(developer.services);

// 14 - сохранение темы
const THEME_KEY = "growing_theme";
const themeBtn = document.querySelector(".theme-toggle");

function updateThemeButton() {
    const isDark = document.body.classList.contains("dark");
    themeBtn.textContent = isDark ? "☀" : "☾";
    themeBtn.setAttribute("aria-label", isDark ? "Переключить на светлую тему" : "Переключить на тёмную тему");
    themeBtn.setAttribute("aria-pressed", String(isDark));
}

// Восстанавливаем тему при загрузке страницы
if (localStorage.getItem(THEME_KEY) === "dark") {
    document.body.classList.add("dark");
}
updateThemeButton();

themeBtn.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark");
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
    updateThemeButton();
});


const questions = document.querySelectorAll(".faq-question");
console.log(questions.length);

for (const button of questions) {
    console.log(button.textContent.trim());
}

const faqItems = document.querySelectorAll(".faq-item");

for (const button of questions) {
    button.addEventListener("click", () => {
        const item = button.closest(".faq-item");
        const isOpen = item.classList.contains("active");

        for (const other of faqItems) {
            const otherButton = other.querySelector(".faq-question");
            other.classList.remove("active");
            otherButton.setAttribute("aria-expanded", "false");
            otherButton.querySelector("span").textContent = "＋";
        }

        if (!isOpen) {
            item.classList.add("active");
            button.setAttribute("aria-expanded", "true");
            button.querySelector("span").textContent = "−";
        }
    });
}

const reviews = [
    {text: "«Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!»", author: "Алина М.", rating: 5},
    {text: "«Понятная структура, удобная навигация и хорошая работа с карточками.»", author: "Данияр К.", rating: 5},
    {text: "«Сайт хорошо смотрится на телефоне, а интерактивные блоки работают быстро.»", author: "Айжан Т.", rating: 4}
];

let currentIndex = 0;
console.log(reviews[currentIndex]);

const reviewText = document.querySelector("#review-text");
const reviewAuthor = document.querySelector("#review-author");
const reviewAvatar = document.querySelector(".review-avatar");
const reviewStars = document.querySelector(".review-stars");
const reviewCounter = document.querySelector("#review-counter");

function renderSlide() {
    const review = reviews[currentIndex];
    reviewText.textContent = review.text;
    reviewAuthor.textContent = review.author;
    reviewAvatar.textContent = review.author[0] + review.author.split(" ")[1][0];
    reviewStars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    reviewStars.setAttribute("aria-label", `Оценка: ${review.rating} из 5`);
    reviewCounter.textContent = String(currentIndex + 1).padStart(2, "0") + " / " + String(reviews.length).padStart(2, "0");
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

document.querySelector("#prev-review").addEventListener("click", prevSlide);
document.querySelector("#next-review").addEventListener("click", nextSlide);

// автослайдер
const reviewCard = document.querySelector("#review-card");
let sliderTimerId = null;

function startAutoSlider() {
    if (sliderTimerId !== null) return; // защита от повторного запуска
    sliderTimerId = setInterval(nextSlide, 5000 );
}

function stopAutoSlider() {
    clearInterval(sliderTimerId);
    sliderTimerId = null;
}

if (reviewCard) {
    reviewCard.addEventListener("mouseenter", stopAutoSlider); // пауза
    reviewCard.addEventListener("mouseleave", startAutoSlider);
}

// Перезапускаем таймер при ручном переключении кнопками
document.querySelector("#prev-review").addEventListener("click", () => {
    stopAutoSlider();
    startAutoSlider();
});
document.querySelector("#next-review").addEventListener("click", () => {
    stopAutoSlider();
    startAutoSlider();
});

startAutoSlider();

renderSlide();


//12
//Задание 01

const projects = [
    {
        id: 1,
        title: "Travel Landing",
        description: "Лендинг туристического сервиса с галереей направлений.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 5,
        year: 2025,
        image: "images/dog.jpg"
    },
    {
        id: 2,
        title: "Shop Online",
        description: "Интернет-магазин с каталогом, корзиной и оформлением заказа.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2025,
        image: "images/dog.jpg"
    },
    {
        id: 3,
        title: "Task Manager",
        description: "Приложение для списка задач с отметками о выполнении.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 4,
        year: 2024,
        image: "images/dog.jpg"
    },
    {
        id: 4,
        title: "Coffee House",
        description: "Лендинг кофейни с меню, ценами и формой бронирования.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2024,
        image: "images/dog.jpg"
    },
    {
        id: 5,
        title: "Book Store",
        description: "Магазин книг с поиском по жанрам и карточками товаров.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2023,
        image: "images/dog.jpg"
    },
    {
        id: 6,
        title: "Weather App",
        description: "Приложение погоды: температура и прогноз на несколько дней.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2026,
        image: "images/dog.jpg"
    },
    {
        id: 7,
        title: "Creative Studio",
        description: "Лендинг креативной студии с портфолио и контактами.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 3,
        year: 2023,
        image: "images/dog.jpg"
    },
    {
        id: 8,
        title: "Sneaker Shop",
        description: "Магазин кроссовок с фильтрами по размеру и бренду.",
        category: "shop",
        technologies: ["HTML", "CSS", "React"],
        rating: 4,
        year: 2026,
        image: "images/dog.jpg"
    },
    {
        id: 9,
        title: "Quiz App",
        description: "Приложение-викторина с подсчётом баллов и результатами.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 3,
        year: 2025,
        image:"images/dog.jpg"    },
    {
        id: 10,
        title: "Fitness Club",
        description: "Лендинг фитнес-клуба с расписанием занятий и тарифами.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2026,
        image: "images/dog.jpg"
    },
    {
        id: 11,
        title: "Flower Market",
        description: "Магазин цветов с каталогом букетов и доставкой.",
        category: "shop",
        technologies: ["HTML", "CSS"],
        rating: 2,
        year: 2023,
        image: "images/dog.jpg"
    },
    {
        id: 12,
        title: "Analytics Dashboard",
        description: "Панель аналитики с графиками и таблицами для бизнеса.",
        category: "app",
        technologies: ["CSS", "JavaScript", "React"],
        rating: 5,
        year: 2025,
        image: "images/dog.jpg"
    }
];

console.log("Проектов в массиве:", projects.length); // 12

// ---------- Задание 04
const projectTitles = projects.map((project) => project.title);
console.log("Названия проектов:", projectTitles);
console.log("Длина совпадает:", projectTitles.length === projects.length); // true

// ---------- Задание 05
const foundProject = projects.find((project) => project.id === 3);
const missingProject = projects.find((project) => project.id === 99);
console.log("Найденный проект:", foundProject);   // объект Task Manager
console.log("Отсутствующий проект:", missingProject); // undefined

if (missingProject) {
    console.log(missingProject.title);
} else {
    console.log("Проект с ID 99 не найден — ошибки нет, мы проверили заранее");
}
const hasReact = projects.some((project) => project.technologies.includes("React"));
const hasPython = projects.some((project) => project.technologies.includes("Python"));
console.log("Есть проект с React:", hasReact);   // true
console.log("Есть проект с Python:", hasPython); // false

// избранные проекты + сохранение фильтров
const FILTERS_KEY = "growing_filters";
const FAVORITES_KEY = "growing_favorites";

const savedFilters = JSON.parse(localStorage.getItem(FILTERS_KEY) ?? "{}");
let favorites = JSON.parse(localStorage.getItem(FAVORITES_KEY) ?? "[]");

let query = "";
let category = savedFilters.category || "all";
let technology = savedFilters.technology || "all";
let sortBy = savedFilters.sortBy || "default";
let limit = 4;

const favCountEl = document.getElementById("fav-count");

function saveFilters() {
    localStorage.setItem(FILTERS_KEY, JSON.stringify({
        category,
        technology,
        sortBy
    }));
}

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
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    updateFavoritesCounter();
    updateProjects();
}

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


// ---------- Задание 07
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

    // кнопка избранная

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


// ---------- Задание 08
function renderProjects(projectList, limit = 4) {
  
    projectsList.textContent = "";

    const visibleProjects = projectList.slice(0, limit);

    visibleProjects.forEach((project) => {
        projectsList.appendChild(createProjectCard(project));
    });
}


// ---------- Задание 09

function filterProjects(projectList, category = "all") {
    if (category === "all") {
        return projectList;
    }
    if (category === "favorites") {
        return projectList.filter((project) => favorites.includes(project.id));
    }
    return projectList.filter((project) => project.category === category);
}


// ---------- Задание 10

function filterByTechnology(projectList, technology = "all") {
    if (technology === "all") {
        return projectList;
    }
    return projectList.filter((project) => project.technologies.includes(technology));
}


// ---------- Задание 11
function sortProjects(projectList, sortBy = "default") {
    const result = [...projectList];

    switch (sortBy) {
        case "name-asc":      // название А → Я
            result.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case "name-desc":     // название Я → А
            result.sort((a, b) => b.title.localeCompare(a.title));
            break;
        case "rating-desc":   // рейтинг от большего к меньшему
            result.sort((a, b) => b.rating - a.rating);
            break;
        case "year-desc":     // год: сначала новые
            result.sort((a, b) => b.year - a.year);
            break;
        default:              // "default" — оставляем исходный порядок
            break;
    }

    return result;
}

// 13

function searchProjects(projectList, query = "") {
    query = query.trim().toLowerCase();

    return projectList.filter((project) =>
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(query))
    );
}



function updateCounter(count) {
    countEl.textContent = count;
    totalEl.textContent = projects.length;
    visibleCountEl.textContent = Math.min(count, limit);
}


// ---------- Задание 14

function updateEmptyState(projectList) {
    const isEmpty = projectList.length === 0;

    emptyState.classList.toggle("hidden", !isEmpty);
    showMoreBtn.classList.toggle("hidden", limit >= projectList.length);
}


function updateProjects() {
    let result = projects;                         // 1. берём все проекты

    result = searchProjects(result, query);        // 2. поиск по тексту
    result = filterProjects(result, category);     // 3. по категории
    result = filterByTechnology(result, technology); // 4. по технологии
    result = sortProjects(result, sortBy);         // 5. сортировка (копия, оригинал цел)

    renderProjects(result, limit);                 // 6. рисуем карточки
    updateCounter(result.length);                  // 7. обновляем счётчик
    updateEmptyState(result);                      // 8. пустое состояние и кнопка
}



function showMore() {
    limit += 4;
    updateProjects();
}

// дебаунс
function debounce(fn, delay = 300) {
    let timerId = null;
    return (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
}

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

categoryButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === category);
});
techSelect.value = technology;
sortSelect.value = sortBy;
updateFavoritesCounter();

updateProjects();


// ---------- Задание 06
const form = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");
const serviceSelect = document.querySelector("#service");
const messageInput = document.querySelector("#message");
const agreeInput = document.querySelector("#agree");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const phoneError = document.querySelector("#phone-error");
const serviceError = document.querySelector("#service-error");
const messageError = document.querySelector("#message-error");
const agreeError = document.querySelector("#agree-error");

const messageCount = document.querySelector("#message-count");
const formFeedback = document.querySelector("#form-feedback");

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;      // Анна-Мария, Өмүрбек, Иван Петров
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;      // что-то@что-то.что-то (без пробелов)
const phoneRe = /^\+996\d{9}$/;                    // +996 и ровно 9 цифр

function showResult(input, error, message) {
    error.textContent = message;
    input.classList.toggle("invalid", message !== "");
    input.classList.toggle("valid", message === "");
    input.setAttribute("aria-invalid", String(message !== ""));
    return message === "";
}

// ---------- Задание 08
function validateName() {
    const value = nameInput.value.trim(); // trim() убирает пробелы по краям
    let message = "";

    if (value === "") {
        message = "Введите имя";
    } else if (value.length < 2) {
        message = "Имя: минимум 2 символа";
    } else if (value.length > 50) {
        message = "Имя: максимум 50 символов";
    } else if (!nameRe.test(value)) {
        message = "Имя может содержать только буквы, пробел и дефис";
    }

    return showResult(nameInput, nameError, message);
}

// ---------- Задание 09
function validateEmail() {
    const valid = emailRe.test(emailInput.value.trim());
    return showResult(emailInput, emailError,
        valid ? "" : "Введите корректный email");
}

// ---------- Задание 10
function validatePhone() {
   
    const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");
    const valid = phoneRe.test(phone);
    return showResult(phoneInput, phoneError,
        valid ? "" : "Введите номер в формате +996 и 9 цифр");
}

// ---------- Задание 12

function validateService() {
    const valid = serviceSelect.value !== "";
    return showResult(serviceSelect, serviceError,
        valid ? "" : "Пожалуйста, выберите услугу");
}

function validateMessage() {
    const length = messageInput.value.trim().length;
    let message = "";

    if (length < 10) {
        message = "Сообщение должно содержать минимум 10 символов";
    } else if (length > 500) {
        message = "Сообщение должно содержать максимум 500 символов";
    }

    return showResult(messageInput, messageError, message);
}

function validateAgreement() {
    return showResult(agreeInput, agreeError,
        agreeInput.checked ? "" : "Необходимо согласие с правилами");
}

function updateMessageCounter() {
    messageCount.textContent = messageInput.value.length;
}

messageInput.addEventListener("input", updateMessageCounter);

// ---------- Задание 11

phoneInput.addEventListener("input", () => {
    const raw = phoneInput.value;

    let digits = raw.replace(/\D/g, "");

   
    if (raw.trim().startsWith("+996") || (digits.startsWith("996") && digits.length > 9)) {
        digits = digits.slice(3);
    } else if (digits.length === 10 && digits.startsWith("0")) {
        digits = digits.slice(1); // местный формат 0700123456
    }

    digits = digits.slice(0, 9);

    let result = digits ? `+996 (${digits.slice(0, 3)}` : "";
    if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
    if (digits.length > 6) result += `-${digits.slice(6, 9)}`;

    phoneInput.value = result;
});

nameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);
phoneInput.addEventListener("blur", validatePhone);
messageInput.addEventListener("blur", validateMessage);
serviceSelect.addEventListener("change", validateService);
agreeInput.addEventListener("change", validateAgreement);

form.addEventListener("input", () => {
    formFeedback.textContent = "";
});

function clearFormState() {
    const fields = [nameInput, emailInput, phoneInput, serviceSelect, messageInput, agreeInput];
    const errors = [nameError, emailError, phoneError, serviceError, messageError, agreeError];

    fields.forEach((field) => {
        field.classList.remove("invalid", "valid");
        field.removeAttribute("aria-invalid");
    });
    errors.forEach((error) => {
        error.textContent = "";
    });
    messageCount.textContent = "0";
}


// 14

const DRAFT_KEY = "growing_form_draft";
const submitBtn = document.querySelector("#submit-btn");
const submitSpinner = document.querySelector("#submit-spinner");
const submitText = document.querySelector("#submit-text");

// Управление состояниями интерфейса формы: loading | success | error | idle
function setFormStatus(state, text = "") {
    formFeedback.textContent = text;
    formFeedback.className = "form-feedback";
    if (state !== "idle" && text) {
        formFeedback.classList.add(state);
    }

    const isLoading = state === "loading";
    if (submitBtn) submitBtn.disabled = isLoading;
    if (submitSpinner) submitSpinner.classList.toggle("hidden", !isLoading);
    if (submitText) submitText.textContent = isLoading ? "Отправка..." : "Отправить заявку";
}

// Сохранение черновика формы в localStorage
function saveFormDraft() {
    const draft = {
        name: nameInput.value,
        email: emailInput.value,
        phone: phoneInput.value,
        service: serviceSelect.value,
        message: messageInput.value
    };
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
}

// Восстановление черновика при открытии страницы
function restoreFormDraft() {
    const rawDraft = localStorage.getItem(DRAFT_KEY);
    if (!rawDraft) return;

    try {
        const draft = JSON.parse(rawDraft);
        if (draft.name) nameInput.value = draft.name;
        if (draft.email) emailInput.value = draft.email;
        if (draft.phone) phoneInput.value = draft.phone;
        if (draft.service) serviceSelect.value = draft.service;
        if (draft.message) {
            messageInput.value = draft.message;
            updateMessageCounter();
        }
    } catch (err) {
        console.warn("Не удалось прочитать черновик формы:", err);
    }
}

restoreFormDraft();

form.addEventListener("input", () => {
    setFormStatus("idle", "");
    saveFormDraft();
});
form.addEventListener("change", saveFormDraft);

// Имитация отправки запроса на сервер через Promise + setTimeout
function fakeSendForm(payload) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Имитируем успешную отправку (90% случаев) или сетевую ошибку (10%)
            const isSuccess = Math.random() > 0.1;
            if (isSuccess) {
                resolve({ status: "ok", received: payload });
            } else {
                reject(new Error("Ошибка сети. Попробуйте отправить заявку ещё раз."));
            }
        }, 1200);
    });
}

// Асинхронная отправка формы с try / catch / finally
form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const isName = validateName();
    const isEmail = validateEmail();
    const isPhone = validatePhone();
    const isService = validateService();
    const isMessage = validateMessage();
    const isAgreement = validateAgreement();

    const isValid = isName && isEmail && isPhone && isService && isMessage && isAgreement;
    if (!isValid) {
        setFormStatus("idle", "");
        return;
    }

    const data = Object.fromEntries(new FormData(form));
    setFormStatus("loading", "Отправляем заявку, подождите...");

    try {
        const response = await fakeSendForm(data);
        console.log("Ответ сервера:", response);

        form.reset();
        clearFormState();
        localStorage.removeItem(DRAFT_KEY);
        setFormStatus("success", "Заявка успешно отправлена!");
    } catch (error) {
        console.error("Ошибка отправки формы:", error);
        setFormStatus("error", error.message || "Не удалось отправить форму.");
    } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (submitSpinner) submitSpinner.classList.add("hidden");
        if (submitText) submitText.textContent = "Отправить заявку";
    }
});




// ---------- Задание 14

function orderService(button) {
    const service = button.dataset.service;   

    serviceSelect.value = service;          
    const index = serviceSelect.selectedIndex;
    if (index <= 0) {
       
        console.warn("В форме нет услуги со значением:", service);
        return;
    }

    
    const text = serviceSelect.options[index].text;
    messageInput.value = `Здравствуйте! Хочу заказать: ${text}.`;
    updateMessageCounter();                  

    validateService();                       
    validateMessage();

    form.scrollIntoView({behavior: "smooth"}); 
    nameInput.focus({preventScroll: true});  
}
