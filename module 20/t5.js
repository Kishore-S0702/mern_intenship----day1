function secondLargest(arr) {
    const sorted = [...new Set(arr)].sort((a, b) => b - a);

    return sorted[1] ?? null;
}

console.log(secondLargest([10, 40, 40, 25]));
console.log(secondLargest([5, 5]));