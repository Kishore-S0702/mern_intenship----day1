const numbers = [10, 25, 8, 40, 30];

const uniqueNumbers = [...new Set(numbers)];

uniqueNumbers.sort((a, b) => b - a);

console.log("Second largest:", uniqueNumbers[1]);