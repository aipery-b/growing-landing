// faq.js — раскрывающийся FAQ-аккордеон (лабораторная №11)

export function initFAQ() {
    const questions = document.querySelectorAll(".faq-question");
    const faqItems = document.querySelectorAll(".faq-item");

    for (const button of questions) {
        button.addEventListener("click", () => {
            const item = button.closest(".faq-item");
            const isOpen = item.classList.contains("active");

            // Сначала закрываем все вопросы...
            for (const other of faqItems) {
                const otherButton = other.querySelector(".faq-question");
                other.classList.remove("active");
                otherButton.setAttribute("aria-expanded", "false");
                otherButton.querySelector("span").textContent = "＋";
            }

            // ...и открываем нажатый (если он был закрыт)
            if (!isOpen) {
                item.classList.add("active");
                button.setAttribute("aria-expanded", "true");
                button.querySelector("span").textContent = "−";
            }
        });
    }
}
