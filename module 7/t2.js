function once(fn) {
    let called = false;

    return function() {
        if (!called) {
            called = true;
            return fn();
        } else {
            console.log("Function already called!");
        }
    };
}

const greet = once(function() {
    console.log("Welcome to JavaScript!");
});

greet();
greet();
greet();