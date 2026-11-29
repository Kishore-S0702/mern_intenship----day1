let a = 20;
let b = 10;
let operator = "+";

switch (operator) {
    case "+":
        console.log("Result:", a + b);
        break;

    case "-":
        console.log("Result:", a - b);
        break;

    case "*":
        console.log("Result:", a * b);
        break;

    case "/":
        if (b !== 0) {
            console.log("Result:", a / b);
        } else {
            console.log("Cannot divide by zero");
        }
        break;

    default:
        console.log("Invalid operator");
}