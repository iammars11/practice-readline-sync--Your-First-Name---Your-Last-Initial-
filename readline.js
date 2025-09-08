const readline = require('readline-sync');
let userName = readline.question("What is your name?");
console.log("Hello, " + userName + "! Let's test your knowledge of values, data types, and operations.");

let dataType = readline.question("Q1: What data type is used for text in JavaScript? ");

let numberAnswer = readline.question("Q2: What is 5 + 7? (Enter a number) ");

let booleanAnswer = readline.question("Q3: True or False: The Value '0' is considered false in JavaScript")

let operationAnswer = readline.question("Q4: What operator is uesed to compare equality in value AND type? ");

let variableAnswer = readline.question("Q5: What keyword is uesed to declare a constant variable in JavaScript? ");

console.log(" Thanks for your answers, " + userName + "! Here's what you said:");
console.log("Q1 Answer: " + dataType);
console.log("Q2 Answer: " + numberAnswer);
console.log("Q3 Answer: " + booleanAnswer);
console.log("Q4 Answer: " + operationAnswer);
console.log("Q5 Answer: " + variableAnswer);
