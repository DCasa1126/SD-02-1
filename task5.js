// Refer to Task 5 in your Instructions to complete this task
const prompt = require("prompt-sync")();
const q = Number(prompt("Ingresa la cantidad de lineas: "));

for (let i = 1; i <= q; i++) {
  if(i % 3 == 0 && i % 5 == 0 && i % 7 == 0){
    console.log("FizzBuzzWoof!");
  } else if(i % 3 == 0){
    console.log("Fizz!");
  }else if(i % 5 == 0){
    console.log("Buzz!");
  }else if(i % 7 == 0){
    console.log("Woof!");
  } else{
    console.log(i);
  };
}