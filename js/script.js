// Growing Landing — лабораторная работа №8: объекты и типы данных JavaScript

// Задание 1. Будущие свойства объекта developer:
// name, position, age, projectCount, monthsLearning, isAvailable, contacts (email, phone, city)

// Задание 2. Создаём объект developer (значения — учебные, замените на свои)
const developer = {
    name: "Ваше имя",
    position: "Ваша профессия",
    age: 18,
    projectCount: 0,
    monthsLearning: 0,
    isAvailable: true,

    // Задание 4. Вложенный объект contacts
    contacts: {
        email: "ваш@email.com",
        phone: "+996 000 000 000",
        city: "Ваш город"
    }
};

console.log("Имя:", developer.name);
console.log("Профессия:", developer.position);

// Задание 3. Проверка типов через typeof
console.log(typeof developer.name);        // "string": имя — текст в кавычках
console.log(typeof developer.age);         // "number": возраст — число без кавычек
console.log(typeof developer.projectCount); // "number": количество проектов — число
console.log(typeof developer.isAvailable);  // "boolean": значение только true или false

// Задание 4. Вывод email, телефона и города через точечную запись
console.log("Email:", developer.contacts.email);
console.log("Телефон:", developer.contacts.phone);
console.log("Город:", developer.contacts.city);

// Задание 5. Квадратные скобки
console.log(developer["name"]);
console.log(developer["contacts"]["city"]);
// developer["name"] — ключ записан строкой "name", JS берёт свойство с этим именем.
// developer[name] — без кавычек JS ищет переменную с именем name; если её нет, будет ошибка.

// Задание 6. Изменение свойств (без повторного const)
console.log("Прежняя профессия:", developer["position"]);
developer["position"] = "JavaScript Developer";
developer["projectCount"] = developer["projectCount"] + 1;
developer["monthsLearning"] = developer["monthsLearning"] + 2;
console.log("Новая профессия:", developer["position"]);
console.log("Новое количество проектов:", developer["projectCount"]);
console.log("Новое количество месяцев:", developer["monthsLearning"]);

// Задание 7. Добавление свойств
developer.status = "Учусь и работаю";
developer.contacts["telegram"] = "@student_demo";
console.log(developer.status);
console.log(developer.contacts["telegram"]);

// Задание 8. Проверка через in
console.log("name" in developer);          // true
console.log("portfolioUrl" in developer);   // false
console.log("contacts" in developer);       // true
console.log("email" in developer.contacts); // true
// "email" in developer вернул бы false: email лежит во вложенном объекте contacts,
// поэтому проверять его нужно внутри developer.contacts.

// Задание 9. undefined и null
developer.middleName = undefined;
developer.contacts.telegram = null;
console.log("middleName" in developer);            // true: ключ есть
console.log("telegram" in developer.contacts);      // true: ключ есть
console.log(developer.middleName === undefined);    // true
console.log(developer.contacts.telegram === null);  // true

// Задание 10. Удаление временного свойства
developer.tempNote = "Временная заметка";
delete developer.tempNote;
console.log("tempNote" in developer); // false: ключа больше нет
console.log(developer.tempNote);      // undefined
// delete полностью удаляет ключ, а null лишь задаёт пустое значение и ключ оставляет.

// Задание 11. Имя в .hero
document.querySelector("#developer-name").textContent = "Привет! Я " + developer.name + " 👋";

// Задание 12. Профессия в .hero
document.querySelector("#developer-position").textContent = developer.position;

// Задание 13. Город и email в #about
document.querySelector("#developer-city").textContent = "Город: " + developer.contacts.city;
document.querySelector("#developer-email").textContent = "Email: " + developer.contacts.email;

// Задание 14. Статистика в #statistics
document.querySelector("#stat-projects").textContent = developer.projectCount;
document.querySelector("#stat-experience").textContent = developer.monthsLearning;

// Задание 15. Статус доступности через if/else
if (developer.isAvailable === true) {
    document.querySelector("#developer-availability").textContent = "Открыт к новым проектам";
} else {
    document.querySelector("#developer-availability").textContent = "Сейчас не принимаю проекты";
}

// Лабораторная №9. Задание 1: через JS уже выводятся имя, профессия, город, email, статистика и статус; статичны навыки, статистика навыков и карточки услуг.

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

    // Лаб. №13, задание 14: кнопка «Заказать». В data-service лежит значение услуги,
    // оно совпадает с value нужного <option> в форме.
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

const themeBtn = document.querySelector(".theme-toggle");
console.log(themeBtn);

function updateThemeButton() {
    const isDark = document.body.classList.contains("dark");
    themeBtn.textContent = isDark ? "☀" : "☾";
    themeBtn.setAttribute("aria-label", isDark ? "Переключить на светлую тему" : "Переключить на тёмную тему");
    themeBtn.setAttribute("aria-pressed", String(isDark));
}

themeBtn.addEventListener("click", (event) => {
    console.log(event.type, event.target);
    document.body.classList.toggle("dark");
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

updateThemeButton();
renderSlide();


/* =====================================================================
   Лабораторная работа №12: методы массивов и динамическое портфолио
   ---------------------------------------------------------------------
   КАРТА КОДА — кто за что отвечает (простыми словами):

   projects            — «база данных»: массив из 12 проектов
   createProjectCard() — делает ОДНУ карточку проекта (как «формочка для печенья»)
   renderProjects()    — рисует на странице первые N карточек
   filterProjects()    — оставляет только выбранную категорию (лендинги / магазины / приложения)
   filterByTechnology()— оставляет только проекты с выбранной технологией
   sortProjects()      — упорядочивает проекты (по названию, рейтингу, году)
   updateCounter()     — пишет «Найдено X из 12 · Показано Y»
   updateEmptyState()  — показывает «Проекты не найдены» и прячет «Показать ещё»
   showMore()          — добавляет ещё 4 карточки
   updateProjects()    — «главный дирижёр»: вызывает всё выше по порядку
   searchProjects()    — (лаб. №13) оставляет проекты, где запрос есть в названии, описании или технологиях

   Состояние (то, что выбрал пользователь): query, category, technology, sortBy, limit.
   Любое действие пользователя → меняем состояние → вызываем updateProjects().

   Во всей работе НЕТ innerHTML, Rest-параметров и сторонних библиотек.
   ===================================================================== */

// ---------- Задание 01. Массив проектов ----------
// 12 объектов: по 4 лендинга (landing), магазина (shop) и приложения (app).
// У каждого: id, title, description, category, technologies, rating (1–5), year, image.
// React есть только у магазинов и приложений — поэтому «Лендинги + React» даст 0 проектов
// (так мы проверяем Empty State).
const projects = [
    {
        id: 1,
        title: "Travel Landing",
        description: "Лендинг туристического сервиса с галереей направлений.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 5,
        year: 2025,
        image: "images/travel-landing.svg"
    },
    {
        id: 2,
        title: "Shop Online",
        description: "Интернет-магазин с каталогом, корзиной и оформлением заказа.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2025,
        image: "images/shop-online.svg"
    },
    {
        id: 3,
        title: "Task Manager",
        description: "Приложение для списка задач с отметками о выполнении.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 4,
        year: 2024,
        image: "images/task-manager.svg"
    },
    {
        id: 4,
        title: "Coffee House",
        description: "Лендинг кофейни с меню, ценами и формой бронирования.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2024,
        image: "images/coffee-house.svg"
    },
    {
        id: 5,
        title: "Book Store",
        description: "Магазин книг с поиском по жанрам и карточками товаров.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2023,
        image: "images/book-store.svg"
    },
    {
        id: 6,
        title: "Weather App",
        description: "Приложение погоды: температура и прогноз на несколько дней.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2026,
        image: "images/weather-app.svg"
    },
    {
        id: 7,
        title: "Creative Studio",
        description: "Лендинг креативной студии с портфолио и контактами.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 3,
        year: 2023,
        image: "images/creative-studio.svg"
    },
    {
        id: 8,
        title: "Sneaker Shop",
        description: "Магазин кроссовок с фильтрами по размеру и бренду.",
        category: "shop",
        technologies: ["HTML", "CSS", "React"],
        rating: 4,
        year: 2026,
        image: "images/sneaker-shop.svg"
    },
    {
        id: 9,
        title: "Quiz App",
        description: "Приложение-викторина с подсчётом баллов и результатами.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 3,
        year: 2025,
        image: "images/quiz-app.svg"
    },
    {
        id: 10,
        title: "Fitness Club",
        description: "Лендинг фитнес-клуба с расписанием занятий и тарифами.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2026,
        image: "images/fitness-club.svg"
    },
    {
        id: 11,
        title: "Flower Market",
        description: "Магазин цветов с каталогом букетов и доставкой.",
        category: "shop",
        technologies: ["HTML", "CSS"],
        rating: 2,
        year: 2023,
        image: "images/flower-market.svg"
    },
    {
        id: 12,
        title: "Analytics Dashboard",
        description: "Панель аналитики с графиками и таблицами для бизнеса.",
        category: "app",
        technologies: ["CSS", "JavaScript", "React"],
        rating: 5,
        year: 2025,
        image: "images/analytics-dashboard.svg"
    }
];

console.log("Проектов в массиве:", projects.length); // 12

// ---------- Задание 04. Названия проектов (map) ----------
// map создаёт НОВЫЙ массив: из каждого проекта берём только title. Оригинал не меняется.
const projectTitles = projects.map((project) => project.title);
console.log("Названия проектов:", projectTitles);
console.log("Длина совпадает:", projectTitles.length === projects.length); // true

// ---------- Задание 05. Проект по ID (find) ----------
// find возвращает ПЕРВЫЙ подходящий объект, а если такого нет — undefined.
const foundProject = projects.find((project) => project.id === 3);
const missingProject = projects.find((project) => project.id === 99);
console.log("Найденный проект:", foundProject);   // объект Task Manager
console.log("Отсутствующий проект:", missingProject); // undefined

// Почему нельзя сразу написать missingProject.title?
// Потому что missingProject — это undefined, а у undefined нет свойств:
// будет ошибка «Cannot read properties of undefined». Поэтому сначала проверяем.
if (missingProject) {
    console.log(missingProject.title);
} else {
    console.log("Проект с ID 99 не найден — ошибки нет, мы проверили заранее");
}

// ---------- Задание 06. Проверка технологии (some + includes) ----------
// some → true/false: есть ли ХОТЯ БЫ ОДИН проект, где в technologies есть нужная строка.
const hasReact = projects.some((project) => project.technologies.includes("React"));
const hasPython = projects.some((project) => project.technologies.includes("Python"));
console.log("Есть проект с React:", hasReact);   // true
console.log("Есть проект с Python:", hasPython); // false


// ---------- Состояние приложения (то, что выбрал пользователь) ----------
let query = "";           // текст из поля поиска (лаб. №13)
let category = "all";      // all | landing | shop | app
let technology = "all";    // all | HTML | CSS | JavaScript | React
let sortBy = "default";    // default | name-asc | name-desc | rating-desc | year-desc
let limit = 4;             // сколько карточек показываем сейчас

// ---------- Находим элементы страницы ----------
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


// ---------- Задание 07. Создание карточки ----------
// Принимает ОДИН проект и возвращает ОДИН готовый элемент <article>.
// Никаких HTML-строк: каждый кусочек создаём через createElement.
function createProjectCard(project) {
    // 1. Контейнер карточки
    const card = document.createElement("article");
    card.classList.add("project-card");

    // 2. Картинка (src — путь, alt — описание для скринридеров)
    const img = document.createElement("img");
    img.classList.add("project-card__image");
    img.src = project.image;
    img.alt = "Превью проекта " + project.title;

    // Тело карточки — сюда складываем текст
    const body = document.createElement("div");
    body.classList.add("project-card__body");

    // 3. Название и год в одной строке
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

    // 4. Описание
    const desc = document.createElement("p");
    desc.classList.add("project-card__desc");
    desc.textContent = project.description;

    // 5. Теги технологий — по одному <span> на каждую строку массива
    const techList = document.createElement("div");
    techList.classList.add("project-card__techs");
    project.technologies.forEach((tech) => {
        const tag = document.createElement("span");
        tag.classList.add("tech-tag");
        tag.textContent = tech;
        techList.appendChild(tag);
    });

    // 6. Рейтинг звёздами: ★ по числу рейтинга, остальное ☆
    const rating = document.createElement("div");
    rating.classList.add("project-card__rating");
    rating.textContent = "★".repeat(project.rating) + "☆".repeat(5 - project.rating);
    rating.setAttribute("aria-label", "Рейтинг " + project.rating + " из 5");

    // 7. Собираем карточку в нужном порядке
    body.appendChild(top);
    body.appendChild(desc);
    body.appendChild(techList);
    body.appendChild(rating);

    card.appendChild(img);
    card.appendChild(body);

    // 8. Возвращаем готовый DOM-элемент (на страницу его добавит renderProjects)
    return card;
}


// ---------- Задание 08. Динамический вывод ----------
// Рисует первые `limit` проектов из переданного списка.
// По умолчанию — 4 карточки.
function renderProjects(projectList, limit = 4) {
    // Сначала очищаем контейнер — иначе при повторном вызове карточки задублируются
    projectsList.textContent = "";

    // slice(0, limit) — берём первые limit элементов (конечный индекс не включается)
    const visibleProjects = projectList.slice(0, limit);

    visibleProjects.forEach((project) => {
        projectsList.appendChild(createProjectCard(project));
    });
}


// ---------- Задание 09. Категории ----------
// filter создаёт НОВЫЙ массив только с нужной категорией. Для "all" — отдаём всё.
function filterProjects(projectList, category = "all") {
    if (category === "all") {
        return projectList;
    }
    return projectList.filter((project) => project.category === category);
}


// ---------- Задание 10. Технологии ----------
// Оставляем проекты, у которых в массиве technologies есть выбранная строка (точное совпадение).
function filterByTechnology(projectList, technology = "all") {
    if (technology === "all") {
        return projectList;
    }
    return projectList.filter((project) => project.technologies.includes(technology));
}


// ---------- Задание 11. Сортировка ----------
// sort() МЕНЯЕТ массив, поэтому сначала делаем копию через spread: [...projectList].
// Так исходный порядок projects никогда не ломается.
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


// ---------- Лаб. №13, задания 03–04. Поиск по нескольким полям ----------
// Возвращает НОВЫЙ массив проектов, где запрос найден в названии, описании ИЛИ технологиях.
// trim() убирает пробелы по краям, toLowerCase() убирает влияние регистра:
// запрос " REACT " найдёт проекты с технологией React. Пустой запрос возвращает все проекты.
function searchProjects(projectList, query = "") {
    query = query.trim().toLowerCase();

    return projectList.filter((project) =>
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(query))
    );
}


// ---------- Задание 12. Счётчик ----------
// count — сколько проектов НАЙДЕНО после всех фильтров.
// Показано = меньшее из count и limit (нельзя показать больше, чем найдено).
function updateCounter(count) {
    countEl.textContent = count;
    totalEl.textContent = projects.length;
    visibleCountEl.textContent = Math.min(count, limit);
}


// ---------- Задание 14. Empty State ----------
// Если результат пустой — показываем «Проекты не найдены».
// Кнопку «Показать ещё» прячем, когда уже показано всё (limit >= длины), в том числе при 0.
function updateEmptyState(projectList) {
    const isEmpty = projectList.length === 0;

    emptyState.classList.toggle("hidden", !isEmpty);
    showMoreBtn.classList.toggle("hidden", limit >= projectList.length);
}


// ---------- Задание 15. Единое обновление ----------
// «Главный дирижёр». Каждый этап получает результат предыдущего.
// Эту функцию вызывают ВСЕ обработчики — других отдельных обновлений нет.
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


// ---------- Задание 13. Показать ещё ----------
// Каждый клик добавляет ещё 4 карточки: 4 → 8 → 12.
function showMore() {
    limit += 4;
    updateProjects();
}


// ---------- Обработчики событий (каждый только меняет состояние и зовёт updateProjects) ----------

// Ввод в поле поиска: каждое изменение текста обновляет список (событие input)
searchInput.addEventListener("input", () => {
    query = searchInput.value;
    limit = 4;
    updateProjects();
});

// Кнопка «×»: очищаем поле вручную и сами вызываем обновление
// (программная смена value событие input не вызывает)
clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    query = "";
    limit = 4;
    updateProjects();
    searchInput.focus();
});

// Клик по категории: подсвечиваем нажатую кнопку, запоминаем категорию, сбрасываем лимит
categoryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        categoryButtons.forEach((other) => other.classList.remove("active"));
        btn.classList.add("active");

        category = btn.dataset.category; // читаем data-category из HTML
        limit = 4;                       // при смене фильтра начинаем с 4 карточек
        updateProjects();
    });
});

// Выбор технологии (change срабатывает, когда выбрали другой пункт)
techSelect.addEventListener("change", () => {
    technology = techSelect.value;
    limit = 4;
    updateProjects();
});

// Выбор сортировки
sortSelect.addEventListener("change", () => {
    sortBy = sortSelect.value;
    limit = 4;
    updateProjects();
});

// Кнопка «Показать ещё»
showMoreBtn.addEventListener("click", showMore);

// Начальный вызов — после подключения всех событий: при загрузке видим 4 карточки из 12
updateProjects();


/* =====================================================================
   Лабораторная работа №13: форма обратной связи, RegExp, валидация
   ---------------------------------------------------------------------
   КАРТА КОДА — кто за что отвечает (простыми словами):

   form, nameInput...  — ссылки на форму и её поля
   showResult()        — красит поле (красный/зелёный) и пишет текст ошибки
   validateName()      — проверяет имя (2–50 букв, пробел и дефис разрешены)
   validateEmail()     — проверяет формат email
   validatePhone()     — проверяет телефон Кыргызстана: +996 и 9 цифр
   validateService()   — проверяет, что услуга выбрана
   validateMessage()   — проверяет длину сообщения (10–500 символов)
   validateAgreement() — проверяет, что стоит галочка согласия
   phone «input»       — маска: превращает 700123456 в +996 (700) 123-456
   updateMessageCounter() — счётчик «N / 500»
   submit              — один обработчик: проверяет всё сразу и «отправляет» без сервера
   orderService()      — кнопка «Заказать» в карточке услуги выбирает услугу в форме

   Не используются: таймеры, Storage, Promise, Fetch, ES-модули, innerHTML.
   ===================================================================== */

// ---------- Задание 06. Ссылки на форму и поля ----------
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

// ---------- Регулярные выражения (из теории) ----------
// ^ и $ — начало и конец строки; \p{L} — любая буква любого алфавита (флаг u включает Unicode)
const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;      // Анна-Мария, Өмүрбек, Иван Петров
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;      // что-то@что-то.что-то (без пробелов)
const phoneRe = /^\+996\d{9}$/;                    // +996 и ровно 9 цифр

// ---------- Показ результата проверки ----------
// Пишет сообщение под полем, красит рамку (invalid / valid) и обновляет aria-invalid.
// Возвращает true, если ошибки нет (message пустая).
function showResult(input, error, message) {
    error.textContent = message;
    input.classList.toggle("invalid", message !== "");
    input.classList.toggle("valid", message === "");
    input.setAttribute("aria-invalid", String(message !== ""));
    return message === "";
}

// ---------- Задание 08. Имя ----------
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

// ---------- Задание 09. Email ----------
function validateEmail() {
    const valid = emailRe.test(emailInput.value.trim());
    return showResult(emailInput, emailError,
        valid ? "" : "Введите корректный email");
}

// ---------- Задание 10. Телефон (+996) ----------
function validatePhone() {
    // replace с флагом g убирает ВСЕ пробелы, скобки и дефисы: "+996 (700) 123-456" → "+996700123456"
    const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");
    const valid = phoneRe.test(phone);
    return showResult(phoneInput, phoneError,
        valid ? "" : "Введите номер в формате +996 и 9 цифр");
}

// ---------- Задание 12. Остальные поля ----------
// Услуга: пустое значение "" — это вариант «Выберите услугу», то есть выбора нет
function validateService() {
    const valid = serviceSelect.value !== "";
    return showResult(serviceSelect, serviceError,
        valid ? "" : "Пожалуйста, выберите услугу");
}

// Сообщение: после trim() от 10 до 500 символов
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

// Согласие: checked — true/false (стоит галочка или нет)
function validateAgreement() {
    return showResult(agreeInput, agreeError,
        agreeInput.checked ? "" : "Необходимо согласие с правилами");
}

// Счётчик показывает фактическую длину текста в поле (0–500)
function updateMessageCounter() {
    messageCount.textContent = messageInput.value.length;
}

messageInput.addEventListener("input", updateMessageCounter);

// ---------- Задание 11. Маска телефона ----------
// Маска только ПОМОГАЕТ вводить номер (подставляет +996, скобки, дефис).
// Она не доказывает, что номер верный — это делает validatePhone().
phoneInput.addEventListener("input", () => {
    const raw = phoneInput.value;

    // 1. Оставляем только цифры
    let digits = raw.replace(/\D/g, "");

    // 2. Убираем код страны, если он уже есть (ввели или вставили сами),
    //    иначе вставка полного номера продублирует +996
    if (raw.trim().startsWith("+996") || (digits.startsWith("996") && digits.length > 9)) {
        digits = digits.slice(3);
    } else if (digits.length === 10 && digits.startsWith("0")) {
        digits = digits.slice(1); // местный формат 0700123456
    }

    // 3. Национальная часть — максимум 9 цифр
    digits = digits.slice(0, 9);

    // 4. Собираем строку по мере ввода. Разделители появляются только когда
    //    есть следующая цифра, поэтому Backspace всегда стирает цифру, а пустое поле остаётся пустым.
    let result = digits ? `+996 (${digits.slice(0, 3)}` : "";
    if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
    if (digits.length > 6) result += `-${digits.slice(6, 9)}`;

    phoneInput.value = result;
});

// ---------- Проверка поля при потере фокуса (blur) и выборе (change) ----------
nameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);
phoneInput.addEventListener("blur", validatePhone);
messageInput.addEventListener("blur", validateMessage);
serviceSelect.addEventListener("change", validateService);
agreeInput.addEventListener("change", validateAgreement);

// При новом вводе убираем старое подтверждение об отправке
form.addEventListener("input", () => {
    formFeedback.textContent = "";
});

// ---------- Очистка стилей, ошибок и счётчика после успеха ----------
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

// ---------- Задания 07 и 13. Отправка формы ----------
// Один обработчик submit: сначала проверяем ВСЁ, потом решаем, отправлять ли.
form.addEventListener("submit", (event) => {
    event.preventDefault(); // не даём странице перезагрузиться

    // Вызываем ВСЕ шесть проверок отдельно (не в одном &&), чтобы все ошибки показались сразу.
    // Если бы мы написали validateName() && validateEmail() && ..., проверка остановилась бы
    // на первой ошибке, а остальные поля остались бы непроверенными.
    const isName = validateName();
    const isEmail = validateEmail();
    const isPhone = validatePhone();
    const isService = validateService();
    const isMessage = validateMessage();
    const isAgreement = validateAgreement();

    const isValid = isName && isEmail && isPhone && isService && isMessage && isAgreement;

    if (!isValid) {
        formFeedback.textContent = "";
        return; // есть ошибки — форму НЕ очищаем
    }

    // Всё верно: собираем данные (сервера нет — просто выводим в консоль)
    const data = Object.fromEntries(new FormData(form));
    console.log("Отправляемые данные:", data);

    // Локальное подтверждение и очистка формы
    form.reset();          // возвращает поля к начальным значениям
    clearFormState();      // reset() не убирает ошибки, рамки и счётчик — делаем сами
    formFeedback.textContent = "Заявка успешно отправлена!";
});


// ---------- Задание 14. Связь карточек услуг с формой ----------
// Нажали «Заказать» → выбираем услугу в форме, заполняем сообщение,
// плавно прокручиваем страницу к форме и ставим курсор в поле имени.
function orderService(button) {
    const service = button.dataset.service;   // 1. значение из data-service

    serviceSelect.value = service;            // 2. выбираем услугу в select
    const index = serviceSelect.selectedIndex;
    if (index <= 0) {
        // такого option нет (или выбран пустой) — защита от ошибки
        console.warn("В форме нет услуги со значением:", service);
        return;
    }

    // 3. Берём подпись выбранного option и подставляем её в сообщение
    const text = serviceSelect.options[index].text;
    messageInput.value = `Здравствуйте! Хочу заказать: ${text}.`;
    updateMessageCounter();                   // счётчик «N / 500» сам не обновится — делаем вручную

    validateService();                        // убираем возможные ошибки у этих двух полей
    validateMessage();

    form.scrollIntoView({behavior: "smooth"}); // 4. прокрутка к форме
    nameInput.focus({preventScroll: true});    // 5. фокус на имя (без второй прокрутки)
}
