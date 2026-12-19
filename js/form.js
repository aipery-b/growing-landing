// form.js — контактная форма: валидация (RegExp), маска телефона, счётчик, черновик, имитация отправки
// (лабораторные №10, №13, №14). Реальный backend не используется — отправка остаётся имитацией.
import {KEYS, readText, writeText, remove} from "./storage.js";

const SUBMIT_TEXT = "Отправить заявку";

// ---------- Элементы формы ----------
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

const submitBtn = document.querySelector("#submit-btn");
const submitSpinner = document.querySelector("#submit-spinner");
const submitText = document.querySelector("#submit-text");

// ---------- Регулярные выражения ----------
const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;      // Анна-Мария, Өмүрбек, Иван Петров
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;      // что-то@что-то.что-то (без пробелов)
const phoneRe = /^\+996\d{9}$/;                    // +996 и ровно 9 цифр

// ---------- Проверка полей ----------
function showResult(input, error, message) {
    error.textContent = message;
    input.classList.toggle("invalid", message !== "");
    input.classList.toggle("valid", message === "");
    input.setAttribute("aria-invalid", String(message !== ""));
    return message === "";
}

function validateName() {
    const value = nameInput.value.trim();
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

function validateEmail() {
    const valid = emailRe.test(emailInput.value.trim());
    return showResult(emailInput, emailError, valid ? "" : "Введите корректный email");
}

function validatePhone() {
    const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");
    const valid = phoneRe.test(phone);
    return showResult(phoneInput, phoneError, valid ? "" : "Введите номер в формате +996 и 9 цифр");
}

function validateService() {
    const valid = serviceSelect.value !== "";
    return showResult(serviceSelect, serviceError, valid ? "" : "Пожалуйста, выберите услугу");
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
    return showResult(agreeInput, agreeError, agreeInput.checked ? "" : "Необходимо согласие с правилами");
}

function updateMessageCounter() {
    messageCount.textContent = messageInput.value.length;
}

// ---------- Маска телефона: +996 (700) 123-456 ----------
function applyPhoneMask() {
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
}

// ---------- Очистка состояния формы ----------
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

// ---------- Состояния отправки: loading | success | error | idle (лаб. 14) ----------
function setFormStatus(state, text = "") {
    formFeedback.textContent = text;
    formFeedback.className = "form-feedback";
    if (state !== "idle" && text) {
        formFeedback.classList.add(state);
    }

    const isLoading = state === "loading";
    submitBtn.disabled = isLoading;
    submitSpinner.classList.toggle("hidden", !isLoading);
    submitText.textContent = isLoading ? "Отправка..." : SUBMIT_TEXT;
}

// ---------- Черновик формы в localStorage (лаб. 14) ----------
function saveFormDraft() {
    const draft = {
        name: nameInput.value,
        email: emailInput.value,
        phone: phoneInput.value,
        service: serviceSelect.value,
        message: messageInput.value
    };
    writeText(KEYS.DRAFT, JSON.stringify(draft));
}

function restoreFormDraft() {
    const rawDraft = readText(KEYS.DRAFT);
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

// ---------- Имитация отправки на сервер: Promise + setTimeout (лаб. 14) ----------
function fakeSendForm(payload) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Успех в 90% случаев, сетевая ошибка — в 10%
            const isSuccess = Math.random() > 0.1;
            if (isSuccess) {
                resolve({status: "ok", received: payload});
            } else {
                reject(new Error("Ошибка сети. Попробуйте отправить заявку ещё раз."));
            }
        }, 1200);
    });
}

async function handleSubmit(event) {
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
        remove(KEYS.DRAFT);
        setFormStatus("success", "Заявка успешно отправлена!");
    } catch (error) {
        console.error("Ошибка отправки формы:", error);
        setFormStatus("error", error.message || "Не удалось отправить форму.");
    }
}

// ---------- Кнопки «Заказать» в карточках услуг (лаб. 13) ----------
export function orderService(button) {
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

// ---------- Инициализация: обработчики навешиваются ОДИН раз ----------
export function initForm() {
    messageInput.addEventListener("input", updateMessageCounter);
    phoneInput.addEventListener("input", applyPhoneMask);

    nameInput.addEventListener("blur", validateName);
    emailInput.addEventListener("blur", validateEmail);
    phoneInput.addEventListener("blur", validatePhone);
    messageInput.addEventListener("blur", validateMessage);
    serviceSelect.addEventListener("change", validateService);
    agreeInput.addEventListener("change", validateAgreement);

    restoreFormDraft();

    // Один обработчик input вместо двух одинаковых (дубликат из старого кода убран)
    form.addEventListener("input", () => {
        setFormStatus("idle", "");
        saveFormDraft();
    });
    form.addEventListener("change", saveFormDraft);

    form.addEventListener("submit", handleSubmit);
}
