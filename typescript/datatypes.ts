let lname = "Nimmi";

let numList:Array<number>;
numList = [1,2,3,4,5];

let results = numList.filter((num)=>num>2);
// let results1 = numList.find((num)=>num===2);
let sum = numList.reduce((acc,num)=>num+acc);

console.log(results);
// console.log(results1);
console.log(sum);

//to remove the enum definition in production use const
const enum Color {
    Red,
    Green,
    Blue
}

let c:Color = Color.Blue;

let swapNumbs:[number,number];
function swapNumbers(num1:number,num2:number):[number,number]{
    return [num2,num1];
}

swapNumbs = swapNumbers(10,20);
swapNumbs[0];
swapNumbs[1];

let department:any;
department = "IT";
department = 10;



