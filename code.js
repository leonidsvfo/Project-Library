const myLibrary = [];

function Book(name, author, year) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
  }
    this.name = name
    this.author = author
    this.year = year
    this.id = self.crypto.randomUUID()
}

function addBookToLibrary(name, author, year) {
    let book = new Book(name, author, year)
    myLibrary.push(book)
}

addBookToLibrary("Il nome della rosa", "Umberto Eco", 1980);
addBookToLibrary("1984", "George Orwell", 1949);
addBookToLibrary("Orgoglio e pregiudizio", "Jane Austen", 1813);
addBookToLibrary("Lo Hobbit", "J.R.R. Tolkien", 1937);
console.log(myLibrary)

myLibrary.forEach(item => {
    let tr = document.createElement("tr")
    let bookName = document.createElement("td")
    let bookAuthor = document.createElement("td")
    let bookYear = document.createElement("td")
    bookName.textContent = item.name
    bookAuthor.textContent = item.author
    bookYear.textContent = item.year
    document.querySelector("tbody").appendChild(tr)
    tr.appendChild(bookName)
    tr.appendChild(bookAuthor)
    tr.appendChild(bookYear)
})

//  name.textContent = item.name let name = 