// Refer to Task 6 in your Instructions to complete this task

const prompt = require("prompt-sync")();
const q = Number(prompt("Ingresa la cantidad de lineas: "));

let divby3 = [];
let divby5 = [];
let divby7 = [];

for (let i = 1; i <= q; i++) {
  if(i % 3 == 0 && i % 5 == 0 && i % 7 == 0){
    console.log("FizzBuzzWoof!");
    primes.push(i);
  } else if(i % 3 == 0){
    console.log("Fizz!");
    divby3.push(i);
  }else if(i % 5 == 0){
    console.log("Buzz!");
    divby5.push(i);
  }else if(i % 7 == 0){
    console.log("Woof!");
    divby7.push(i);
  } else{
    console.log(i);
    primes.push(i);
  };
}

console.log("Numeros buzz:" + divby3);
console.log("Numeros fizz:" + divby5);
console.log("Numeros woof:" + divby7);