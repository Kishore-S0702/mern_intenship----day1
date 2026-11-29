function safeDivide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }

    return a / b;
}

try {
    console.log(safeDivide(10, 2));
    console.log(safeDivide(10, 0));
} catch (error) {
    console.log("Error:", error.message);
}