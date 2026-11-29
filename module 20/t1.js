const reverse = s => [...s].reverse().join("");

const isPalindrome = s => {
    const t = s.toLowerCase().replace(/[^a-z0-9]/g, "");
    return t === reverse(t);
};

console.log(reverse("intern"));
console.log(isPalindrome("Madam"), isPalindrome("React"));