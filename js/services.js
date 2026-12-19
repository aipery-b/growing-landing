// services.js — карточки услуг (лабораторные №8, №12, №13; данные — из JSON, лаб. №15)
import {orderService} from "./form.js";

// Данные теперь приходят из data/services.json (лаб. №15). Здесь они хранятся «внутри» модуля.
let services = [];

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

    // Лаб. 13: кнопка «Заказать». В data-service лежит значение услуги для формы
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

function renderServices(list) {
    const container = document.querySelector("#services-list");
    container.replaceChildren(); // очищаем, чтобы карточки не дублировались при повторной загрузке

    list.forEach((service, index) => {
        container.appendChild(createServiceCard(service, index));
    });
}

// ======================= ЛАБ. 15 =======================
// Задание 05. Динамический рендеринг: обновляем внутренние данные и вызываем рендер.
export function setServices(data) {
    services = data;
    renderServices(services);
}
