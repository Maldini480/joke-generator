// Данные: массивы цитат и шуток
const data = {
  quotes: [
    { text: "Знание — сила.", author: "Фрэнсис Бэкон" },
    { text: "Мыслю, следовательно, существую.", author: "Рене Декарт" },
    { text: "Краткость — сестра таланта.", author: "А. П. Чехов" },
    { text: "Путь в тысячу ли начинается с первого шага.", author: "Лао-цзы" },
    { text: "Я знаю, что ничего не знаю.", author: "Сократ (приписывается)" },
    { text: "Дорогу осилит идущий.", author: "Пословица" },
    { text: "Терпение и труд всё перетрут.", author: "Пословица" },
    { text: "Повторение — мать учения.", author: "Пословица" }
  ],
  jokes: [
    { text: "Почему программисты путают Хэллоуин и Рождество? Потому что 31 Oct = 25 Dec." },
    { text: "— Ты сделал домашку? — Она в процессе компиляции." },
    { text: "В мире есть 10 типов людей: кто понимает двоичную систему и кто нет." },
    { text: "Работает? Не трогай. Не работает? Кто трогал?!" },
    { text: "— Почему код не работает? — Не знаю. — Почему код заработал? — Тоже не знаю." },
    { text: "Лучший способ найти ошибку — показать программу преподавателю." },
    { text: "Студент не спит, студент загружает обновления." },
    { text: "— Сколько программистов нужно, чтобы заменить лампочку? — Ни одного, это проблема железа." }
  ]
};

const textEl = document.getElementById("text");
const authorEl = document.getElementById("author");
const copyBtn = document.getElementById("copy");
const tabs = document.querySelectorAll(".tab");

let type = "quotes";   // выбранная категория
let current = null;    // то, что сейчас на экране

// Показывает случайный элемент, не повторяя предыдущий
function generate() {
  const list = data[type].filter(item => item !== current);
  current = list[Math.floor(Math.random() * list.length)];
  textEl.textContent = current.text;
  authorEl.textContent = current.author ? "— " + current.author : "";
  copyBtn.textContent = "Копировать";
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

document.getElementById("generate").addEventListener("click", generate);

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
