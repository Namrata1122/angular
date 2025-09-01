// num3? -> optional parameter
function add(num1:number,num2:number,num3?:number):number{
    return num3?num1+num2+num3 :num1+num2;
}

console.log(add(2,3));

// required parameter num3 = 10
const sub = (num1:number,num2:number,num3=10):number=>{
    return num1-num2;
}

console.log(sub(2,3));

const mul = function(num1:number,num2:number){
    return num1*num2;
}

function add2(num1:number, num2:number, ...num3:number[]):number{
    return num1+num2+num3.reduce((a,b)=> a+b,0);
}
let nums = [1,2,3,4,5];
console.log(add2(2,3,...nums));
console.log(2,3,4,5,6,7);
console.log(1,2,...[7,8]);

function getItems<T>(items:T[]):T[]{
    return new Array<T>().concat(items);
}

let concatResult = getItems<number>([1,2,3,4]);

let concatString = getItems<string>(['a','b','c'])