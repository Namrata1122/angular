import type { User, Login } from './interfaces';

interface Address{
    street:string;
        city:string;
        state:string;
        pin:string;
}

// why classes : to write services and components or wrap business logic in classes
class Employee implements Login{
    // use # or private to make it private
    // #id!:number;
    // protected is useful  for extends
    protected id!:number;
    name!:string;
    address!:Address;

    get empID():number{
        return this.id;
    }

    set empID(id:number){
        this.id = id;
    }

    static getEmployeeCount():number{
        return 50;
    }

    constructor(id:number,name:string, address:Address){
        this.id = id;
        this.name = name;
        this.address = address;
    }

    Login():User{
        return {name:"Nimmi",id:1,email:''};
    }

    getNameWithAddress():string{
        return `${this.name} stays at ${this.address}`;
    }
}

class Manager extends Employee{
    constructor(id:number,name:string,address:Address){
        super(id,name,address);
    }
    getNameWithAddress(): string {
        return `${this.name} is a manager at ${this.address}`;
    }
}

let Jhon = new Employee(1,"Jhon",{
    street:"ABC",
    city:"Bangalore",
    state:"Karnataka",
    pin:"567843"
});
let address = Jhon.getNameWithAddress();
// Jhon.id = 1;
// Jhon.name = "Jhon";
// Jhon.address = "Highway 45";

Jhon.empID = 100;

console.log(Jhon);
console.log(address);

let Mike = new Manager(1, "Mike", {
    street:"ABC",
    city:"Bangalore",
    state:"Karnataka",
    pin:"567843"
});
console.log(Mike.getNameWithAddress());

console.log(Employee.getEmployeeCount());