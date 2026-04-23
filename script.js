let title = "first pr";
let screens = "Простые, Сложные, Интерактивные";
let screenPrice = 28;
let rollback = 33;
let fullPrice = 100000000000;
let adaptive = true;

//alert("Привет");
console.log("Привет");

console.log(title);
console.log(fullPrice);
console.log(adaptive);
console.log(`Стоимость верстки экранов ${screenPrice} рублей`);
console.log(`Стоимость разработки сайта ${fullPrice} рублей`);
console.log(screens.toLowerCase().split(","));
console.log(fullPrice * (rollback / 100));
