// profile.js — данные разработчика и блок «Обо мне» (лабораторные №6–9)
// Перенесено из старого script.js без изменений в поведении.

const developer = {
    name: "Айпери",
    position: "Frontend Developer",
    projectCount: 8,
    monthsLearning: 10,
    isAvailable: true,
    contacts: {
        email: "bejsenalieva@email.com",
        phone: "+996 567 987 342",
        city: "Бишкек"
    },
    skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"]
};

function createSkillTag(skill) {
    const span = document.createElement("span");
    span.classList.add("skill-tag");
    span.textContent = skill;
    return span;
}

function renderSkills(skills) {
    const container = document.querySelector("#skills-list");
    container.replaceChildren();

    for (const skill of skills) {
        container.appendChild(createSkillTag(skill));
    }
}

export function initProfile() {
    document.querySelector("#developer-name").textContent = "Привет! Я " + developer.name + " 👋";
    document.querySelector("#developer-position").textContent = developer.position;
    document.querySelector("#developer-city").textContent = "Город: " + developer.contacts.city;
    document.querySelector("#developer-email").textContent = "Email: " + developer.contacts.email;

    document.querySelector("#stat-projects").textContent = developer.projectCount;
    document.querySelector("#stat-experience").textContent = developer.monthsLearning;
    document.querySelector("#skills-count").textContent = developer.skills.length;

    document.querySelector("#developer-availability").textContent = developer.isAvailable
        ? "Открыт к новым проектам"
        : "Сейчас не принимаю проекты";

    renderSkills(developer.skills);
}
