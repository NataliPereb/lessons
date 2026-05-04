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

const inputText = document.querySelectorAll(".main-controls input[type=text]");
const mainControlsSelect = document.querySelectorAll(".main-controls select");
const check = document.querySelectorAll("input[type=checkbox]");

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
        this.addTitle();
        startBtn.addEventListener("click", () => this.start());
        screenBtn.addEventListener("click", () => this.addScreenBlock());
        inputRange.addEventListener("input", (e) => {
            const value = e.target.value;
            spanRange.textContent = value;
            this.rollback = +value;
        });
        resetBtn.addEventListener("click", () => this.reset());
    },
    addTitle() {
        document.title = title.textContent;
    },
    start() {
        if (!appData.isFormValid()) {
            alert("Заполните все поля выбора экранов и их количество");
            return;
        }
        this.addScreens();
        this.addServices();
        this.addPrices();

        this.showResult();
        this.disabled(true);
    },
    disabled(bool) {
        inputText.forEach((elem) => {
            elem.disabled = bool;
        });
        mainControlsSelect.forEach((elem) => {
            elem.disabled = bool;
        });
        screenBtn.disabled = bool;
        if (bool) {
            startBtn.style.display = "none";
            resetBtn.style.display = "inline-block";
        } else {
            startBtn.style.display = "inline-block";
            resetBtn.style.display = "none";
        }
        inputRange.disabled = bool;
        check.forEach((checkbox) => {
            checkbox.disabled = bool;
        });
    },
    reset() {
        screen = document.querySelectorAll(".screen");
        for (let i = screen.length - 1; i > 0; i--) {
            screen[i].remove();
        }

        inputText.forEach((elem) => {
            elem.value = "";
        });

        mainControlsSelect.forEach((elem) => {
            elem.selectedIndex = 0;
        });
        const check = document.querySelectorAll("input[type=checkbox]");
        check.forEach((checkbox) => {
            checkbox.checked = false;
        });

        inputRange.value = 0;
        spanRange.textContent = "0";
        this.rollback = 0;

        for (let i = 0; i < totalInputs.length; i++) {
            totalInputs[i].value = "0";
        }

        this.screens = [];
        this.screenPrice = 0;
        this.servicePricesPercent = 0;
        this.servicePricesNumber = 0;
        this.fullPrice = 0;
        this.servicePercentPrice = 0;
        this.servicesPercent = {};
        this.servicesNumber = {};

        this.disabled(false);
    },
    isNumber(num) {
        return !isNaN(parseFloat(num)) && isFinite(num);
    },
    showResult() {
        priceLayout.value = this.screenPrice;
        priceAdditional.value =
            this.servicePricesPercent + this.servicePricesNumber;
        totalPrice.value = this.fullPrice;
        priceWithRollback.value = this.servicePercentPrice;
    },
    addScreens() {
        screen = document.querySelectorAll(".screen");
        screen.forEach((screen, index) => {
            const select = screen.querySelector("select");
            const input = screen.querySelector("input");
            const selectName =
                select.options[select.selectedIndex].textContent.trim();

            this.screens.push({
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
                this.servicesPercent[label.textContent] = +input.value;
            }
        });

        numberItems.forEach((item) => {
            const check = item.querySelector("input[type=checkbox]");
            const label = item.querySelector("label");
            const input = item.querySelector("input[type=text]");
            if (check.checked) {
                this.servicesNumber[label.textContent] = +input.value;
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
        this.screenPrice = this.screens.reduce(
            (sum, screen) => sum + +screen.price,
            0,
        );

        for (let key in this.servicesNumber) {
            this.servicePricesNumber += this.servicesNumber[key];
        }

        for (let key in this.servicesPercent) {
            this.servicePricesPercent +=
                (this.screenPrice * this.servicesPercent[key]) / 100;
        }

        this.fullPrice =
            this.screenPrice +
            this.servicePricesPercent +
            this.servicePricesNumber;

        this.servicePercentPrice = Math.ceil(
            this.fullPrice - (this.fullPrice * this.rollback) / 100,
        );

        let totalScreensCount = 0;

        totalScreensCount = this.screens.reduce(
            (sum, screen) => sum + screen.count,
            0,
        );
        screensCount.value = totalScreensCount;
    },

    logger() {
        console.log(`Название проекта: ${this.title}`);
        console.log(`Типы экранов:`, this.screens);
        console.log(`Адаптив: ${this.adaptive ? "Да" : "Нет"}`);
        console.log(`Услуги:`, this.services);
        console.log(`Полная стоимость: ${this.fullPrice}`);
        console.log(`Стоимость со скидкой: ${this.servicePercentPrice}`);
        console.log(`Скидка: ${this.discount}`);
    },
};

appData.init();
