"use strict";

let title;
let screens;
let screenPrice;
let adaptive;

let rollback = 10;
let fullPrice;
let servicePercentPrice;
let service1;
let service2;

const isNumber = function (num) {
    return !isNaN(parseFloat(num)) && isFinite(num);
};

const asking = function () {
    title = prompt("Как называется ваш проект?", "Калькулятор верстки");
    screens = prompt(
        "Какие типы экранов нужно разработать?",
        "Простые, сложные",
    );

    do {
        screenPrice = prompt("Сколько будет стоить данная работа?");
    } while (!isNumber(screenPrice));

    adaptive = confirm("Нужен ли адаптив на сайте?");
};
asking();

const showTypeOf = function (variable) {
    console.log(variable, typeof variable);
};

const getRolleBackMessage = function (price) {
    if (price >= 30000) {
        return "Даем скидку в 10%";
    } else if (price >= 15000 && price < 30000) {
        return "Даем скидку в 5%";
    } else if (price >= 0 && price < 15000) {
        return "Скидка не предусмотрена";
    } else if (price < 0) {
        return "Что то пошло не так";
    }
};

const getAllServicePrices = function () {
    let sum = 0;

    for (let i = 0; i < 2; i++) {
        if (i === 0) {
            service1 = prompt("Какой дополнительный тип услуги нужен?");
        } else if (i === 1) {
            service2 = prompt("Какой дополнительный тип услуги нужен?");
        }

        let price;
        do {
            price = +prompt("Сколько это будет стоить?");
        } while (!isNumber(sum));

        sum += price;
    }
    return sum;
};
let allServicePrices = getAllServicePrices();

function getFullPrice(screenPrice, allServicePrices) {
    return screenPrice + allServicePrices;
}
fullPrice = getFullPrice(screenPrice, allServicePrices);

let getTitle = function (title) {
    let titleLower = title.trim().toLowerCase();
    let res = titleLower.charAt(0).toUpperCase() + titleLower.slice(1);
    return res;
};

function getServicePercentPrices(fullPrice, rollback) {
    return Math.ceil(fullPrice - (fullPrice * rollback) / 100);
}
servicePercentPrice = getServicePercentPrices(fullPrice, rollback);

showTypeOf(title);
showTypeOf(screenPrice);
showTypeOf(adaptive);

console.log(allServicePrices);

console.log(screens);
console.log(getRolleBackMessage(fullPrice));
console.log(servicePercentPrice);
