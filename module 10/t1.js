const book = {
    title: "The Alchemist",
    author: "Paulo Coelho",
    year: 1988,

    summary() {
        return `${this.title} was written by ${this.author} in ${this.year}.`;
    }
};

console.log(book.summary());