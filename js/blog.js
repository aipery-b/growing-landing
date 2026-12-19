// =====================================================================
// blog.js — ЛАБ. 15, задания 09–10: раздел Blog (внешний REST API — JSONPlaceholder)
// Публикации + авторы (параллельно), поиск, фильтр автора, «Показать ещё», комментарии.
// =====================================================================
import {requestJSON} from "./api.js";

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

function debounce(fn, delay = 300) {
    let timerId = null;
    return (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
}

const BASE = "https://jsonplaceholder.typicode.com";
const PAGE_SIZE = 6; // показываем по 6 публикаций

// ---------- Состояние Blog ----------
let posts = [];
let users = [];
let query = "";
let limit = PAGE_SIZE;
let loading = false;

// Комментарии: кэш (postId -> массив), «идёт запрос» и «карточка раскрыта»
const commentsCache = new Map();
const commentsLoading = new Set();
const openPosts = new Set();

// ---------- Элементы ----------
const view = getSectionView("blog");
const searchInput = document.querySelector("#blog-search");
const authorSelect = document.querySelector("#blog-author");
const blogList = document.querySelector("#blog-list");
const moreBtn = document.querySelector("#blog-more");
const emptyMsg = document.querySelector("#blog-empty");
const countEl = document.querySelector("#blog-count");
const visibleEl = document.querySelector("#blog-visible");

// ---------- Задание 10. Автор по userId ----------
// userId у публикации = id у пользователя. find() вернёт объект или undefined.
function findAuthor(userId) {
    return users.find((user) => user.id === userId);
}

// ---------- Задание 10. Поиск + фильтр автора (работают вместе) ----------
function filterPosts(list, searchQuery, authorId) {
    return list.filter((post) =>
        post.title.toLowerCase().includes(searchQuery.trim().toLowerCase()) &&
        (authorId === "all" || post.userId === Number(authorId))
    );
}

// ---------- Комментарии ----------
function loadComments(postId) {
    return requestJSON(BASE + "/posts/" + postId + "/comments");
}

function createComment(comment) {
    const item = document.createElement("article");
    item.classList.add("blog-comment");

    const name = document.createElement("strong");
    name.textContent = comment.name;

    const body = document.createElement("p");
    body.textContent = comment.body;

    item.appendChild(name);
    item.appendChild(body);
    return item;
}

// ---------- Карточка публикации ----------
function createBlogCard(post, author) {
    const card = document.createElement("article");
    card.classList.add("blog-card");

    const title = document.createElement("h3");
    title.textContent = post.title;

    const body = document.createElement("p");
    body.classList.add("blog-card__text");
    body.textContent = post.body;

    // Автор: кружок с первой буквой + имя
    const authorWrap = document.createElement("div");
    authorWrap.classList.add("blog-author");
    const avatar = document.createElement("span");
    avatar.classList.add("blog-avatar");
    avatar.textContent = author ? author.name[0] : "?";
    const name = document.createElement("span");
    name.textContent = author?.name ?? "Неизвестный автор";
    authorWrap.appendChild(avatar);
    authorWrap.appendChild(name);

    // Кнопка «Читать подробнее» + область комментариев
    const readBtn = document.createElement("button");
    readBtn.type = "button";
    readBtn.classList.add("button", "button-outline", "blog-read");
    readBtn.textContent = "Читать подробнее";
    readBtn.setAttribute("aria-expanded", "false");

    const box = document.createElement("div");
    box.classList.add("blog-comments");
    box.hidden = true;

    const status = document.createElement("p");
    status.classList.add("data-status");
    status.setAttribute("role", "status");
    status.hidden = true;

    const retry = document.createElement("button");
    retry.type = "button";
    retry.classList.add("button", "button-outline", "retry-btn");
    retry.textContent = "Повторить";
    retry.hidden = true;

    const list = document.createElement("div");
    list.classList.add("blog-comments__list");

    box.appendChild(status);
    box.appendChild(retry);
    box.appendChild(list);

    // Показ комментариев в тех же состояниях Loading / Error / Empty / Success
    function showCommentsState(state, message = "") {
        showState({status, retry, content: list}, state, message);
    }

    function renderComments(comments) {
        list.replaceChildren();
        comments.forEach((comment) => list.appendChild(createComment(comment)));
        showCommentsState(comments.length === 0 ? "empty" : "success", "Комментариев пока нет");
    }

    async function showComments() {
        // Уже загружали — берём из кэша, запрос не нужен
        if (commentsCache.has(post.id)) {
            renderComments(commentsCache.get(post.id));
            return;
        }
        // Защита от повторного запроса для той же публикации
        if (commentsLoading.has(post.id)) return;

        commentsLoading.add(post.id);
        retry.disabled = true;
        showCommentsState("loading", "Загрузка комментариев...");

        try {
            const comments = await loadComments(post.id);
            commentsCache.set(post.id, comments);
            renderComments(comments);
        } catch (err) {
            // Ошибка касается только этих комментариев — весь Blog остаётся на месте
            showCommentsState("error", "Не удалось загрузить комментарии: " + err.message);
            console.error("Ошибка комментариев:", err);
        } finally {
            commentsLoading.delete(post.id);
            retry.disabled = false;
        }
    }

    function setOpen(isOpen) {
        box.hidden = !isOpen;
        readBtn.setAttribute("aria-expanded", String(isOpen));
        readBtn.textContent = isOpen ? "Скрыть комментарии" : "Читать подробнее";
        if (isOpen) {
            openPosts.add(post.id);
            showComments();
        } else {
            openPosts.delete(post.id);
        }
    }

    readBtn.addEventListener("click", () => setOpen(box.hidden));
    retry.addEventListener("click", showComments);

    card.appendChild(title);
    card.appendChild(body);
    card.appendChild(authorWrap);
    card.appendChild(readBtn);
    card.appendChild(box);

    // После перерисовки списка («Показать ещё», поиск) возвращаем раскрытые карточки
    if (openPosts.has(post.id)) {
        setOpen(true);
    }

    return card;
}

// ---------- Рендер списка ----------
function renderBlog() {
    const filtered = filterPosts(posts, query, authorSelect.value);

    blogList.replaceChildren(); // чистим список, затем добавляем первые limit карточек
    filtered.slice(0, limit).forEach((post) => {
        blogList.appendChild(createBlogCard(post, findAuthor(post.userId)));
    });

    countEl.textContent = filtered.length;
    visibleEl.textContent = Math.min(filtered.length, limit);
    emptyMsg.hidden = filtered.length > 0;          // «Ничего не найдено» — это не ошибка загрузки
    moreBtn.hidden = limit >= filtered.length;      // нечего показывать дальше — прячем кнопку
}

// Заполняем select авторов через createElement("option")
function fillAuthors() {
    const previous = authorSelect.value || "all";
    authorSelect.replaceChildren();

    const all = document.createElement("option");
    all.value = "all";
    all.textContent = "Все авторы";
    authorSelect.appendChild(all);

    users.forEach((user) => {
        const option = document.createElement("option");
        option.value = user.id;
        option.textContent = user.name;
        authorSelect.appendChild(option);
    });

    // Если ранее выбранный автор ещё существует — оставляем выбор
    authorSelect.value = users.some((user) => String(user.id) === previous) ? previous : "all";
}

// ---------- Задание 10. Загрузка posts и users параллельно ----------
export async function loadBlog() {
    if (loading) return;
    loading = true;
    view.retry.disabled = true;

    try {
        showState(view, "loading", "Загрузка публикаций...");

        const [loadedPosts, loadedUsers] = await Promise.all([
            requestJSON(BASE + "/posts"),
            requestJSON(BASE + "/users")
        ]);

        posts = loadedPosts;
        users = loadedUsers;
        limit = PAGE_SIZE;

        fillAuthors();

        if (posts.length === 0) {
            showState(view, "empty", "Публикаций пока нет");
        } else {
            renderBlog();
            showState(view, "success");
        }
    } catch (err) {
        // Свою ошибку Blog показывает сам и не мешает остальным разделам сайта
        showState(view, "error", "Не удалось загрузить Blog: " + err.message);
        console.error("Ошибка загрузки Blog:", err);
    } finally {
        loading = false;
        view.retry.disabled = false;
    }
}

// Обработчики навешиваются один раз (вызывается из main.js)
export function initBlog() {
    // Поиск с debounce: перерисовываем, когда пользователь перестал печатать
    searchInput.addEventListener("input", debounce(() => {
        query = searchInput.value;
        limit = PAGE_SIZE;   // при смене условий возвращаемся к первым 6 записям
        renderBlog();
    }, 300));

    authorSelect.addEventListener("change", () => {
        limit = PAGE_SIZE;
        renderBlog();
    });

    moreBtn.addEventListener("click", () => {
        limit += PAGE_SIZE;
        renderBlog();
    });

    view.retry.addEventListener("click", loadBlog);
}
