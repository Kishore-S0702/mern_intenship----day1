const numbers = [10, 20, 10, 30, 20, 40];

const uniqueNumbers = [...new Set(numbers)];

console.log("Original array:", numbers);
console.log("After removing duplicates:", uniqueNumbers);