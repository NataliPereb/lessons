"use strict";

const numBot = function () {
    let randomNumber = Math.floor(Math.random() * 100) + 1;

    return function gamebot() {
        let userNumber = prompt("Угадай число от 1 до 100");

        if (userNumber === null) {
            alert("Игра окончена");
            return;
        }

        if (userNumber === "" || isNaN(Number(userNumber))) {
            alert("Введи число!");
            return gamebot(); // Рекурсивный вызов
        }

        if (userNumber > randomNumber) {
            alert("Загаданное число меньше");
            return gamebot();
        } else if (userNumber < randomNumber) {
            alert("Загаданное число больше");
            return gamebot();
        } else {
            alert("Поздравляю, Вы угадали!!!");
            return;
        }
    };
};

const start = numBot();
start();
