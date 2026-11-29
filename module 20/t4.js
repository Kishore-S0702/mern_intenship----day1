const frequency = word =>
    [...word].reduce((map, ch) => {
        map[ch] = (map[ch] ?? 0) + 1;
        return map;
    }, {});

console.log(frequency("banana"));