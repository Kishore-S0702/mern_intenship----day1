const word = "banana";
const count = {};

for (let char of word) {
    if (count[char]) {
        count[char]++;
    } else {
        count[char] = 1;
    }
}

console.log(count);