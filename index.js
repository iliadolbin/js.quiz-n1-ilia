let favoriteNumber = 7;
const PI = 3.14;

console.log("Favorite Number:", favoriteNumber);
console.log("Value of PI:", PI);

let name = "ilia";
let age = 14;
console.log(`My name is ${name} and I am ${age} years old.`);

let city = "Paris";
let country = "France";
console.log(`City: ${city}, Country: ${country}`);


let num = Number("45.8");
console.log(num + 10);

let strFalse = String(false);
console.log(strFalse, typeof strFalse);

let value = "123abc";
console.log(isNaN(Number(value)));


let area = 6 * 8;
console.log(area);

let a = 5, b = 9;
[a, b] = [b, a];
console.log(a, b);


let randomNum = Math.floor(Math.random() * 20) + 1;
console.log(randomNum);

console.log(Math.ceil(7.81));
console.log(Math.floor(7.81));

console.log(Math.min(42, 17, 29, 5));
console.log(Math.max(42, 17, 29, 5));


let str = "7";
let num2 = 2;

console.log(str + num2);
console.log(str - num2);