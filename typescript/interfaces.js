"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// object destructuring
let { name: userName, id, email: userLogin } = {
    name: "Nimmi", email: "", id: 1
};
let user = { name: "Jhon", id: 1, email: "" };
user.name;
user.email;
let employee = { name: "Nimmi", id: 1, email: "", salary: 19000 };
// Array destructuring
let [user1, user2, ...restUsers] = [
    { name: "Nimmi", email: " ", id: 1 },
    { name: "Jhon", id: 2, email: "" },
    { name: "Milton", id: 3, email: "" },
    { name: "David", id: 4, email: "" },
    { name: "Copperfield", id: 5, email: "" }
];
console.log(user1);
console.log(user2);
console.log(restUsers);
let result = restUsers.filter(user => user.id > 3);
//# sourceMappingURL=interfaces.js.map