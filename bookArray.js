const mysql = require('mysql2/promise');

const bookArray = [
{id_book: 1, name: "VARCHAR(20)", author: "VARCHAR(20)", isbn:"1234567890"},
{id_book: 2, name: "VARCHAR(20)", author: "VARCHAR(20)", isbn:"1234567891"},
{id_book: 3, name: "VARCHAR(20)", author: "VARCHAR(20)", isbn:"1234567892"}

];

console.log("2.Type:", typeof bookArray);

console.log("3. Whole bookArray:", bookArray);

console.log("4. First field:", bookArray);

console.log("5. First book's name:", bookArray[0].name);

console.log("6. Numbers of field:", bookArray.length);

console.log("7. Every book's name:");
bookArray.forEach((book) => {
    console.log(book.name);
});


