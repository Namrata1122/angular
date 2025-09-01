// interfaces dont exist in JS so its not present in production
export interface User{
    name:string;
    age?:number;
    id:number;
    email:string;
}

// object destructuring
let {name:userName,id,email:userLogin} :User={
    name:"Nimmi",email:"",id:1
}

let user:User = {name:"Jhon",id:1,email:""};

user.name;
user.email;

interface Employees extends User{
    salary:number;
}

let employee:Employees = {name:"Nimmi",id:1,email:"",salary:19000};

export interface Login {
    Login():User;
}

// Array destructuring
let [user1,user2,...restUsers]: User[] = [
    {name:"Nimmi",email:" ",id:1},
    {name:"Jhon",id:2,email:""},
    {name:"Milton",id:3,email:""},
    {name:"David",id:4,email:""},
    {name:"Copperfield",id:5,email:""}
];

console.log(user1);
console.log(user2);
console.log(restUsers);

let result = restUsers.filter(user=>user.id>3)

// Decorators
// @component({})
class component{
    constructor(public name:String){}
}