class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError";
    }
}

function validateEmail(email) {
    if (!email.includes("@")) {
        throw new ValidationError("Email must contain @ symbol");
    }

    return "Valid email";
}

try {
    console.log(validateEmail("kishore@gmail.com"));
    console.log(validateEmail("kishoregmail.com"));
} catch (error) {
    console.log(error.name + ":", error.message);
}