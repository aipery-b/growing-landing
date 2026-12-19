// reviews.js — слайдер отзывов (лабораторная №11 + автослайдер; данные — из JSON, лаб. №15)

let reviews = [];
let currentIndex = 0;
let sliderTimerId = null;

const reviewText = document.querySelector("#review-text");
const reviewAuthor = document.querySelector("#review-author");
const reviewAvatar = document.querySelector(".review-avatar");
const reviewStars = document.querySelector(".review-stars");
const reviewCounter = document.querySelector("#review-counter");
const reviewCard = document.querySelector("#review-card");

// Инициалы автора: «Алина М.» -> «АМ». Не падает, если в имени одно слово.
function getInitials(author) {
    return author.split(" ").filter(Boolean).slice(0, 2).map((word) => word[0]).join("");
}

function renderSlide() {
    if (reviews.length === 0) {
        reviewCounter.textContent = "00 / 00";
        return;
    }

    const review = reviews[currentIndex];
    reviewText.textContent = review.text;
    reviewAuthor.textContent = review.author;
    reviewAvatar.textContent = getInitials(review.author);
    reviewStars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    reviewStars.setAttribute("aria-label", `Оценка: ${review.rating} из 5`);
    reviewCounter.textContent = String(currentIndex + 1).padStart(2, "0") + " / " + String(reviews.length).padStart(2, "0");
}

function nextSlide() {
    if (reviews.length === 0) return;
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

function prevSlide() {
    if (reviews.length === 0) return;
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

function startAutoSlider() {
    if (sliderTimerId !== null) return;          // защита от повторного запуска
    if (reviews.length < 2) return;              // лаб. 15: при пустом массиве (и одном отзыве) интервал не нужен
    sliderTimerId = setInterval(nextSlide, 5000);
}

export function stopAutoSlider() {
    clearInterval(sliderTimerId);
    sliderTimerId = null;
}

// Навешиваем обработчики ОДИН раз (вызывается из main.js)
export function initSlider() {
    const prevBtn = document.querySelector("#prev-review");
    const nextBtn = document.querySelector("#next-review");

    // Кнопки: листаем и перезапускаем таймер, чтобы слайд не сменился сразу после клика
    prevBtn.addEventListener("click", () => {
        prevSlide();
        stopAutoSlider();
        startAutoSlider();
    });
    nextBtn.addEventListener("click", () => {
        nextSlide();
        stopAutoSlider();
        startAutoSlider();
    });

    // Пауза автослайдера при наведении мыши на карточку
    reviewCard.addEventListener("mouseenter", stopAutoSlider);
    reviewCard.addEventListener("mouseleave", startAutoSlider);
}

// ======================= ЛАБ. 15 =======================
// Задание 05. Данные пришли из reviews.json -> обновляем состояние и рисуем слайдер.
export function setReviews(data) {
    reviews = data;
    currentIndex = 0;      // сбрасываем индекс: в новом массиве может быть меньше отзывов
    stopAutoSlider();      // убираем старый интервал, чтобы не было двух таймеров
    renderSlide();
    startAutoSlider();     // запускаем только если отзывов хватает (не при пустом массиве)
}
