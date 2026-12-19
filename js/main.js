// =====================================================================
// main.js — ТОЧКА ВХОДА приложения (лаб. №15, задание 12)
// Это единственный файл, который подключён в index.html (type="module").
// Остальные модули подтягиваются через import.
// =====================================================================
import {initTheme} from "./theme.js";
import {initFAQ} from "./faq.js";
import {initForm} from "./form.js";
import {initProfile} from "./profile.js";
import {initProjects} from "./projects.js";
import {initSlider} from "./reviews.js";
import {initBlog, loadBlog} from "./blog.js";
import {reload} from "./content.js";
import {demo} from "./api.js";

async function init() {
    // 1. Всё, что не зависит от данных, запускаем ОДИН раз
    initTheme();
    initFAQ();
    initForm();
    initProfile();

    // 2. Обработчики проектов и слайдера; фильтры восстанавливаются до первого рендера
    initProjects();
    initSlider();
    initBlog();

    // 3. Задание 08: учебная демонстрация доступна из Console, но сама не запускается
    window.runHttpDemo = demo;

    // 4. Локальные данные и Blog грузятся независимо друг от друга.
    //    allSettled не прерывается, если один из запросов упал: ошибка Blog не блокирует остальной сайт.
    await Promise.allSettled([reload(), loadBlog()]);
}

init().catch(console.error);
