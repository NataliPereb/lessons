"use strict";

//let title;
//let screens;
//let screenPrice;
//let adaptive;

//let rollback = 10;
//let fullPrice;
//let servicePercentPrice;
//let service1;
//let service2;

const appData = {
    title: "",
    screens: "",
    screenPrice: 0,
    adaptive: "",
    rollback: 10,
    allServicePrices: 0,
    fullPrice: 0,
    servicePercentPrice: 0,
    service1: "",
    service2: "",
    discount: "",

    isNumber(num) {
        return !isNaN(parseFloat(num)) && isFinite(num);
    },

    asking() {
        appData.title = prompt(
            "Как называется ваш проект?",
            "Калькулятор верстки",
        );
        appData.screens = prompt(
            "Какие типы экранов нужно разработать?",
            "Простые, сложные",
        );
        do {
            appData.screenPrice = prompt("Сколько будет стоить данная работа?");
        } while (!appData.isNumber(appData.screenPrice));

        appData.adaptive = confirm("Нужен ли адаптив на сайте?");
    },

    getRolleBackMessage(price) {
        if (price >= 30000) {
            return "Даем скидку в 10%";
        } else if (price >= 15000 && price < 30000) {
            return "Даем скидку в 5%";
        } else if (price >= 0 && price < 15000) {
            return "Скидка не предусмотрена";
        } else if (price < 0) {
            return "Что то пошло не так";
        }
    },

    getAllServicePrices() {
        let sum = 0;

        for (let i = 0; i < 2; i++) {
            if (i === 0) {
                appData.service1 = prompt(
                    "Какой дополнительный тип услуги нужен?",
                );
            } else if (i === 1) {
                appData.service2 = prompt(
                    "Какой дополнительный тип услуги нужен?",
                );
            }

            let price;
            do {
                price = +prompt("Сколько это будет стоить?");
            } while (!appData.isNumber(price));
            sum += price;
        }

        return sum;
    },

    getFullPrice() {
        return appData.screenPrice + appData.allServicePrices;
    },

    getTitle() {
        let titleLower = appData.title.trim().toLowerCase();
        let res = titleLower.charAt(0).toUpperCase() + titleLower.slice(1);
        return res;
    },

    getServicePercentPrices() {
        return Math.ceil(
            appData.fullPrice - (appData.fullPrice * appData.rollback) / 100,
        );
    },

    start() {
        appData.asking();
        appData.allServicePrices = appData.getAllServicePrices();
        appData.fullPrice = appData.getFullPrice();
        appData.servicePercentPrice = appData.getServicePercentPrices();
        appData.title = appData.getTitle();
        appData.discount = appData.getRolleBackMessage(appData.fullPrice);

        appData.logger();
    },

    logger() {
        for (let key in appData) {
            console.log(appData[key]);
        }
    },
};

appData.start();
