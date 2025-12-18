// Problem 2: Composition - Library and Book
// Implement your Book and Library classes below

class Book {
    constructor(title, author, isbn) {
        this.title = title;
        this.author = author;
        this.isbn = isbn;
        this.isAvailable = true;
    }

}

class Library {
    #books;
    #checkedOut;

    constructor(name) {
        this.name = name;
        this.#books = [];
        this.#checkedOut = [];
    }


    getBooks() {
        return this.#books;
    }

    getCheckedOut() {
        return this.#checkedOut;
    }


    addBook(book) {
        this.#books.push(book);
    }


    checkoutBook(title) {
        for (let i = 0; i < this.#books.length; i++) {
            if (this.#books[i].title === title && this.#books[i].isAvailable) {
                const book = this.#books.splice(i, 1)[0];
                book.isAvailable = false;
                this.#checkedOut.push(book);
                return true;
            }
        }
        return false;
    }


    returnBook(title) {
        for (let i = 0; i < this.#checkedOut.length; i++) {
            if (this.#checkedOut[i].title === title) {
                const book = this.#checkedOut.splice(i, 1)[0]
                book.isAvailable = true;
                this.#books.push(book)
                return true;
            }
        }
        return false;
    }
}

module.exports = { Book, Library };
