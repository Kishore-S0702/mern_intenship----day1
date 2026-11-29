class Library {
    constructor() {
        this.books = [];
    }

    addBook(book) {
        this.books.push(book);
        console.log(book + " added");
    }

    removeBook(book) {
        this.books = this.books.filter(b => b !== book);
        console.log(book + " removed");
    }

    listBooks() {
        console.log("Available Books:", this.books);
    }
}

const library = new Library();

library.addBook("JavaScript");
library.addBook("Python");
library.addBook("Java");

library.listBooks();

library.removeBook("Python");

library.listBooks();