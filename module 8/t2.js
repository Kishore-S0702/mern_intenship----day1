let sentence = "JavaScript is interesting";

let count = 0;

for (let char of sentence.toLowerCase()) {
    if ("aeiou".includes(char)) {
        count++;
    }
}

console.log("Sentence:", sentence);
console.log("Number of vowels:", count);