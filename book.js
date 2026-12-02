const book = {

bookArray: [
{id_book: 1, name: "Marvel Civil War", author: "Stuart Moore", isbn: 1234567890},

{id_book: 2, name: "The Yellow Wallpaper", author: "Charlotte Perkins", isbn: 1234567891},

{id_book: 3, name: "The Monkey's Paw", author: "W.W. Jacobs", isbn: 1234567892}

],

getAllBooks() {
console.log(this.bookArray);

},

getOneBook(x) {

const foundBook = this.bookArray.find((item) => item.id_book === x);
console.log(foundBook);
},

addBook(id_book, name, author, isbn) {
    this.bookArray.push({ id_book, name, author, isbn});
    }
};

console.log("All Books")
book.getAllBooks();

console.log("getOneBook")
book.getOneBook(2);

console.log("Add New Book")
book.addBook(4,"New Book", "Reader", "1234567890");
book.getAllBooks();