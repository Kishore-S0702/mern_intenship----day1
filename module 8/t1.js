let text = "madam";

// Reverse the string
let reversed = text.split("").reverse().join("");

console.log("Original:", text);
console.log("Reversed:", reversed);

// Check palindrome
if (text === reversed) {
    console.log("It is a palindrome");
} else {
    console.log("It is not a palindrome");
}