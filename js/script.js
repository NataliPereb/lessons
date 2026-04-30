"use strict";

const title = document.getElementsByTagName("h1")[0];
const handlerBtns = document.getElementsByClassName("handler_btn");
const startBtn = handlerBtns[0];
const resetBtn = handlerBtns[1];
const screenBtn = document.querySelector(".screen-btn");
const percentItems = document.querySelectorAll(".other-items.percent");
const numberItems = document.querySelectorAll(".other-items.number");
const inputRange = document.querySelector('.rollback input[type="range"]');
const spanRange = document.querySelector(".rollback span");
const totalInputs = document.getElementsByClassName("total-input");
const priceLayout = totalInputs[0];
const screensCount = totalInputs[1];
const priceAdditional = totalInputs[2];
const totalPrice = totalInputs[3];
const priceWithRollback = totalInputs[4];
let screen = document.querySelectorAll(".screen");

const appData = {
    title: "",
    screens: [],
    screenPrice: 0,
    adaptive: "",
    rollback: 10,
    allServicePrices: 0,
    fullPrice: 0,
    servicePercentPrice: 0,
    services: {},
    discount: "",

    start() {
        appData.asking();
        appData.addPrices();
        appData.getFullPrice();
        appData.getServicePercentPrices();
        appData.getTitle();

        appData.getRolleBackMessage(appData.fullPrice);

        appData.logger();
    },

    isNumber(num) {
        return !isNaN(parseFloat(num)) && isFinite(num);
    },

    isValid(value, type) {
        if (value === null) return false;
        let str = String(value).trim();
        if (str === "") return false;

        if (type === "text") {
            for (let i = 0; i < str.length; i++) {
                let code = str.charCodeAt(i);
                if (
                    (code >= 65 && code <= 90) ||
                    (code >= 97 && code <= 122) ||
                    (code >= 1040 && code <= 1103) ||
                    code === 1025 ||
                    code === 1105
                ) {
                    return true;
                }
            }
            return false;
        }

        if (type === "number") {
            for (let i = 0; i < str.length; i++) {
                if (str[i] < "0" || str[i] > "9") {
                    return false;
                }
            }
            return true;
        }

        return false;
    },

    asking() {
        do {
            appData.title = prompt(
                "Как называется ваш проект?",
                "Калькулятор верстки",
            );
        } while (!appData.isValid(appData.title, "text"));

        for (let i = 0; i < 2; i++) {
            let name;
            do {
                name = prompt("Какие типы экранов нужно разработать?");
            } while (!appData.isValid(name, "text"));
            let price = 0;

            do {
                price = prompt("Сколько будет стоить данная работа?");
            } while (!appData.isValid(price, "number"));

            appData.screens.push({ id: i, name: name, price: price });
        }

        for (let i = 0; i < 2; i++) {
            let name;
            do {
                name = prompt("Какой дополнительный тип услуги нужен?");
            } while (!appData.isValid(name, "text"));

            let price = 0;

            do {
                price = prompt("Сколько это будет стоить?");
            } while (!appData.isValid(price, "number"));

            if (appData.services[name] !== undefined) {
                name += i;
            }

            appData.services[name] = +price;
        }

        appData.adaptive = confirm("Нужен ли адаптив на сайте?");
    },

    addPrices() {
        appData.screenPrice = appData.screens.reduce(
            (sum, screen) => sum + +screen.price,
            0,
        );

        for (let key in appData.services) {
            appData.allServicePrices += appData.services[key];
        }
    },

    getRolleBackMessage(price) {
        if (price >= 30000) {
            appData.discount = "Даем скидку в 10%";
        } else if (price >= 15000 && price < 30000) {
            appData.discount = "Даем скидку в 5%";
        } else if (price >= 0 && price < 15000) {
            appData.discount = "Скидка не предусмотрена";
        } else if (price < 0) {
            appData.discount = "Что то пошло не так";
        }
    },

    getFullPrice() {
        appData.fullPrice = appData.screenPrice + appData.allServicePrices;
    },

    getTitle() {
        let a = appData.title.trim().toLowerCase();
        appData.title = a.charAt(0).toUpperCase() + a.slice(1);
    },

    getServicePercentPrices() {
        appData.servicePercentPrice = Math.ceil(
            appData.fullPrice - (appData.fullPrice * appData.rollback) / 100,
        );
    },

    logger() {
        console.log(`Название проекта: ${appData.title}`);
        console.log(`Типы экранов:`, appData.screens);
        console.log(`Адаптив: ${appData.adaptive ? "Да" : "Нет"}`);
        console.log(`Услуги:`, appData.services);
        console.log(`Полная стоимость: ${appData.fullPrice}`);
        console.log(`Стоимость со скидкой: ${appData.servicePercentPrice}`);
        console.log(`Скидка: ${appData.discount}`);
    },
};

appData.start();
