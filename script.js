const booksConteiner = document.querySelector(".books");
const books = Array.from(booksConteiner.querySelectorAll(".book"));
const adv = document.querySelector(".adv");

// Восстановление опрядка книг
const booksInOrder = [
    books[1],
    books[0],
    books[4],
    books[3],
    books[5],
    books[2],
];
booksConteiner.innerHTML = "";
booksInOrder.forEach((book) => booksConteiner.appendChild(book));

// Заменить картинку заднего фона на другую из папки image
document.body.style.backgroundImage = "url('./image/you-dont-know-js.jpg')";

// Исправление заголовка книги 3
const book3 = books.find((book) => {
    const title = book.querySelector("h2 a").textContent;
    return title.includes("Книга 3.");
});

if (book3) {
    const link = book3.querySelector("h2 a");
    link.textContent = "Книга 3. this и Прототипы Объектов";
}

// Удалить рекламу со страницы
if (adv) adv.remove();

// Восстановить порядок глав во второй и пятой книге
const currentBooks = Array.from(booksConteiner.querySelectorAll(".book"));

const book2 = currentBooks[1];
const book2Items = Array.from(book2.querySelectorAll("li"));
const book2Order = [
    book2Items[0],
    book2Items[1],
    book2Items[3],
    book2Items[6],
    book2Items[7],
    book2Items[8],
    book2Items[4],
    book2Items[5],
    book2Items[9],
    book2Items[10],
    book2Items[2],
];
book2.querySelector("ul").innerHTML = "";
book2Order.forEach((item) => book2.querySelector("ul").appendChild(item));

const book5 = currentBooks[4];
const book5Items = Array.from(book5.querySelectorAll("li"));
const book5Order = [
    book5Items[0],
    book5Items[1],
    book5Items[9],
    book5Items[3],
    book5Items[4],
    book5Items[2],
    book5Items[5],
    book5Items[6],
    book5Items[7],
    book5Items[8],
    book5Items[10],
];
book5.querySelector("ul").innerHTML = "";
book5Order.forEach((item) => book5.querySelector("ul").appendChild(item));

const book6 = currentBooks[5];
const newChapter = document.createElement("li");
newChapter.textContent = "Глава 8: За пределами ES6";
const ul = book6.querySelector("ul");
ul.insertBefore(newChapter, ul.lastElementChild);
