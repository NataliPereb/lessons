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
    servicePricesPercent: 0,
    servicePricesNumber: 0,
    fullPrice: 0,
    servicePercentPrice: 0,
    servicesPercent: {},
    servicesNumber: {},
    discount: "",
    init() {
        appData.addTitle();
        startBtn.addEventListener("click", appData.start);
        screenBtn.addEventListener("click", appData.addScreenBlock);
        inputRange.addEventListener("input", (e) => {
            const value = e.target.value;
            spanRange.textContent = value;
            appData.rollback = +value;
        });
    },
    addTitle() {
        document.title = title.textContent;
    },
    start() {
        if (!appData.isFormValid()) {
            alert("Заполните все поля выбора экранов и их количество");
            return;
        }
        appData.addScreens();
        appData.addServices();
        appData.addPrices();

        appData.showResult();
        console.log(appData);
    },
    isNumber(num) {
        return !isNaN(parseFloat(num)) && isFinite(num);
    },
    showResult() {
        priceLayout.value = appData.screenPrice;
        priceAdditional.value =
            appData.servicePricesPercent + appData.servicePricesNumber;
        totalPrice.value = appData.fullPrice;
        priceWithRollback.value = appData.servicePercentPrice;
    },
    addScreens() {
        screen = document.querySelectorAll(".screen");
        screen.forEach((screen, index) => {
            const select = screen.querySelector("select");
            const input = screen.querySelector("input");
            const selectName =
                select.options[select.selectedIndex].textContent.trim();

            appData.screens.push({
                id: index,
                name: selectName,
                price: +select.value * +input.value,
                count: +input.value,
            });
        });
    },
    addServices() {
        percentItems.forEach((item) => {
            const check = item.querySelector("input[type=checkbox]");
            const label = item.querySelector("label");
            const input = item.querySelector("input[type=text]");
            if (check.checked) {
                appData.servicesPercent[label.textContent] = +input.value;
            }
        });

        numberItems.forEach((item) => {
            const check = item.querySelector("input[type=checkbox]");
            const label = item.querySelector("label");
            const input = item.querySelector("input[type=text]");
            if (check.checked) {
                appData.servicesNumber[label.textContent] = +input.value;
            }
        });
    },
    addScreenBlock() {
        const cloneScreen = screen[0].cloneNode(true);
        screen[screen.length - 1].before(cloneScreen);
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
    isFormValid() {
        const screens = document.querySelectorAll(".screen");
        let isValid = true;

        screens.forEach((screen) => {
            const select = screen.querySelector("select");
            const input = screen.querySelector("input");

            if (!select.value || !input.value || input.value <= 0) {
                isValid = false;
            }
        });

        return isValid;
    },

    addPrices() {
        appData.screenPrice = appData.screens.reduce(
            (sum, screen) => sum + +screen.price,
            0,
        );

        for (let key in appData.servicesNumber) {
            appData.servicePricesNumber += appData.servicesNumber[key];
        }

        for (let key in appData.servicesPercent) {
            appData.servicePricesPercent +=
                (appData.screenPrice * appData.servicesPercent[key]) / 100;
        }

        appData.fullPrice =
            appData.screenPrice +
            appData.servicePricesPercent +
            appData.servicePricesNumber;

        appData.servicePercentPrice = Math.ceil(
            appData.fullPrice - (appData.fullPrice * appData.rollback) / 100,
        );

        let totalScreensCount = 0;

        totalScreensCount = appData.screens.reduce(
            (sum, screen) => sum + screen.count,
            0,
        );
        screensCount.value = totalScreensCount;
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

appData.init();
