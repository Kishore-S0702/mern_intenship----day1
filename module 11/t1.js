const arr1 = [10, 20, 30, 40];
const arr2 = [30, 40, 50, 60];

const merged = [...arr1, ...arr2];

const unique = [...new Set(merged)];

console.log(unique);