// Адреса API (бесплатные, без ключа). Тексты приходят на английском и переводятся на русский
const API = {
  quotes: "https://dummyjson.com/quotes/random",
  jokes: "https://v2.jokeapi.dev/joke/Programming?safe-mode"
};

const textEl = document.getElementById("text");
const authorEl = document.getElementById("author");
const copyBtn = document.getElementById("copy");
const generateBtn = document.getElementById("generate");
const tabs = document.querySelectorAll(".tab");
const buttons = document.querySelectorAll("button");

let type = "quotes";   // выбранная категория
let current = null;    // то, что сейчас на экране

// Переводит текст на русский через API MyMemory.
// Если перевод не удался, оставляет английский текст
async function translate(text) {
  try {
    const url = "https://api.mymemory.translated.net/get?langpair=en|ru&q=" + encodeURIComponent(text);
    const response = await fetch(url);
    const data = await response.json();
    if (Number(data.responseStatus) !== 200) return text;
    return data.responseData.translatedText;
  } catch (error) {
    return text;
  }
}

// Запрашивает у API случайную цитату или шутку
async function generate() {
  buttons.forEach(b => b.disabled = true);
  textEl.textContent = "Загрузка...";
  authorEl.textContent = "";
  copyBtn.textContent = "Копировать";
  current = null;

  try {
    const response = await fetch(API[type]);
    if (!response.ok) throw new Error(response.status);
    const data = await response.json();

    if (type === "quotes") {
      current = { text: data.quote, author: data.author };
    } else {
      // шутка бывает из одной или из двух частей
      current = { text: data.type === "single" ? data.joke : `${data.setup} — ${data.delivery}` };
    }

    current.text = await translate(current.text);

    textEl.textContent = current.text;
    authorEl.textContent = current.author ? "— " + current.author : "";
  } catch (error) {
    textEl.textContent = "Не удалось загрузить. Проверьте интернет и попробуйте ещё раз.";
  }

  buttons.forEach(b => b.disabled = false);
}

// Переключение вкладок
tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    type = tab.dataset.type;
    generate();
  });
});

generateBtn.addEventListener("click", generate);

// Копирование в буфер обмена
copyBtn.addEventListener("click", async () => {
  if (!current) return;
  const full = current.author ? `${current.text} — ${current.author}` : current.text;
  try {
    await navigator.clipboard.writeText(full);
    copyBtn.textContent = "Скопировано!";
  } catch {
    copyBtn.textContent = "Не удалось";
  }
});

generate();
