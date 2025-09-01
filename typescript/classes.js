"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// why classes : to write services and components or wrap business logic in classes
class Employee {
    get empID() {
        return this.id;
    }
    set empID(id) {
        this.id = id;
    }
    static getEmployeeCount() {
        return 50;
    }
    constructor(id, name, address) {
        this.id = id;
        this.name = name;
        this.address = address;
    }
    Login() {
        return { name: "Nimmi", id: 1, email: '' };
    }
    getNameWithAddress() {
        return `${this.name} stays at ${this.address}`;
    }
}
class Manager extends Employee {
    constructor(id, name, address) {
        super(id, name, address);
    }
    getNameWithAddress() {
        return `${this.name} is a manager at ${this.address}`;
    }
}
let Jhon = new Employee(1, "Jhon", {
    street: "ABC",
    city: "Bangalore",
    state: "Karnataka",
    pin: "567843"
});
let address = Jhon.getNameWithAddress();
// Jhon.id = 1;
// Jhon.name = "Jhon";
// Jhon.address = "Highway 45";
Jhon.empID = 100;
console.log(Jhon);
console.log(address);
let Mike = new Manager(1, "Mike", {
    street: "ABC",
    city: "Bangalore",
    state: "Karnataka",
    pin: "567843"
});
console.log(Mike.getNameWithAddress());
console.log(Employee.getEmployeeCount());
//# sourceMappingURL=classes.js.map