"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// num3? -> optional parameter
function add(num1, num2, num3) {
    return num3 ? num1 + num2 + num3 : num1 + num2;
}
console.log(add(2, 3));
// required parameter num3 = 10
const sub = (num1, num2, num3 = 10) => {
    return num1 - num2;
};
console.log(sub(2, 3));
const mul = function (num1, num2) {
    return num1 * num2;
};
function add2(num1, num2, ...num3) {
    return num1 + num2 + num3.reduce((a, b) => a + b, 0);
}
let nums = [1, 2, 3, 4, 5];
console.log(add2(2, 3, ...nums));
console.log(2, 3, 4, 5, 6, 7);
console.log(1, 2, ...[7, 8]);
function getItems(items) {
    return new Array().concat(items);
}
let concatResult = getItems([1, 2, 3, 4]);
let concatString = getItems(['a', 'b', 'c']);
//# sourceMappingURL=functions.js.map