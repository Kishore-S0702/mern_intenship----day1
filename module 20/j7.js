function debounce(fn, delay) {
    let timer;

    return (...args) => {
        clearTimeout(timer);

        timer = setTimeout(() => fn(...args), delay);
    };
}

const search = debounce(
    q => console.log("Searching:", q),
    100
);

search("r");
search("re");
search("react");