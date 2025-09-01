"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let lname = "Nimmi";
let numList;
numList = [1, 2, 3, 4, 5];
let results = numList.filter((num) => num > 2);
// let results1 = numList.find((num)=>num===2);
let sum = numList.reduce((acc, num) => num + acc);
console.log(results);
// console.log(results1);
console.log(sum);
//to remove the enum definition in production use const
var Color;
(function (Color) {
    Color[Color["Red"] = 0] = "Red";
    Color[Color["Green"] = 1] = "Green";
    Color[Color["Blue"] = 2] = "Blue";
})(Color || (Color = {}));
let c = Color.Blue;
let swapNumbs;
function swapNumbers(num1, num2) {
    return [num2, num1];
}
swapNumbs = swapNumbers(10, 20);
swapNumbs[0];
swapNumbs[1];
let department;
department = "IT";
department = 10;
//# sourceMappingURL=datatypes.js.map