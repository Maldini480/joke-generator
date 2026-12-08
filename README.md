# Генератор цитат и шуток

Веб-приложение, которое по нажатию кнопки показывает случайную цитату или шутку из интернета.

**Сайт:** https://maldini480.github.io/joke-generator/  
**Дизайн в Figma:** https://www.figma.com/design/V0iLRWdYKYGSZjwSaxrCMy/Untitled?node-id=1-18

## Возможности

- Две категории: Quotes (цитаты) и Jokes (шутки про программирование)
- Новый текст по кнопке Generate
- Копирование текста по кнопке Copy
- Сообщение об ошибке, если текст не загрузился

Тексты приходят на английском языке.

## Технологии

HTML, CSS, JavaScript (fetch, async/await), GitHub Pages.

## API

| Данные | Адрес | Ключ |
|---|---|---|
| Цитаты | https://dummyjson.com/quotes/random | не нужен |
| Шутки | https://v2.jokeapi.dev/joke/Programming?safe-mode | не нужен |

## Файлы

- `index.html` — структура страницы
- `style.css` — оформление
- `script.js` — запросы к API и обработка нажатий
- `images.png` — значок вкладки

## Запуск

Скачайте репозиторий и откройте `index.html` в браузере. Нужен интернет.

## Автор

Мамразаков Нурислам, группа SCA - 25C, Ala-Too International University
