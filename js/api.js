// =====================================================================
// api.js — ЛАБ. 15 (задание 03): универсальная загрузка данных через Fetch API
// Все запросы к серверу в проекте идут через эти две функции.
// =====================================================================

/**
 * Делает HTTP-запрос и возвращает данные из JSON.
 * fetch() НЕ считает ошибкой ответ 404 или 500 — он выбросит ошибку только при
 * проблемах с сетью. Поэтому мы сами проверяем response.ok (статусы 200–299)
 * и вручную выбрасываем ошибку через throw — тогда она попадёт в catch.
 */
export async function requestJSON(url, options) {
    const response = await fetch(url, options);

    if (!response.ok) {
        throw new Error("HTTP " + response.status + " (" + url + ")");
    }

    // 204 No Content — «успешно, но тела нет», вызывать json() на таком ответе нельзя
    if (response.status === 204) {
        return null;
    }

    return response.json();
}

/**
 * Загружает локальный JSON-файл из папки data/.
 * Путь "./data/..." считается от адреса страницы (index.html), а не от файла api.js.
 */
export function loadJSON(file) {
    return requestJSON("./data/" + file);
}

const demoBase = "https://jsonplaceholder.typicode.com/posts";
const demoHeaders = {"Content-Type": "application/json"};
const demoPost = {title: "Demo", body: "Text", userId: 1};

export async function demo() {
    console.log("GET:", await requestJSON(demoBase + "/1"));

    for (const method of ["POST", "PUT", "PATCH"]) {
        const url = method === "POST" ? demoBase : demoBase + "/1";
        const body = method === "PATCH" ? {title: "New"} : demoPost;
        console.log(method + ":", await requestJSON(url, {
            method, headers: demoHeaders, body: JSON.stringify(body)
        }));
    }

    console.log("DELETE:", await requestJSON(demoBase + "/1", {method: "DELETE"}));
}

