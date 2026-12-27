const myLibrary = [];

function showInLiberary (book) {
    let tr = document.createElement("tr")
    let bookName = document.createElement("td")
    let bookAuthor = document.createElement("td")
    let bookYear = document.createElement("td")
    bookName.textContent = book.name
    bookAuthor.textContent = book.author
    bookYear.textContent = book.year
    document.querySelector("tbody").appendChild(tr)
    tr.appendChild(bookName)
    tr.appendChild(bookAuthor)
    tr.appendChild(bookYear)
}

function Book(name, author, year) {
    this.name = name
    this.author = author
    this.year = year
    this.id = self.crypto.randomUUID()
}

function addBookToLibrary(name, author, year) {
    let book = new Book(name, author, year)
    myLibrary.push(book)
    showInLiberary(book)
}

addBookToLibrary("Il nome della rosa", "Umberto Eco", 1980);
addBookToLibrary("1984", "George Orwell", 1949);
addBookToLibrary("Orgoglio e pregiudizio", "Jane Austen", 1813);
addBookToLibrary("Lo Hobbit", "J.R.R. Tolkien", 1937);



// Get the modal
let modal = document.getElementById("myModal");

// Get the button that opens the modal
let btn = document.getElementById("myBtn");

// Get the <span> element that closes the modal
let span = document.getElementsByClassName("close")[0];

// When the user clicks on the button, open the modal
btn.onclick = function() {
  modal.style.display = "flex";
}

// When the user clicks on <span> (x), close the modal
span.onclick = function() {
  modal.style.display = "none";
}

// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}

document.getElementById("myForm").addEventListener("submit", function (event) {
    event.preventDefault()
    let year = document.getElementById("year")
    let title = document.getElementById("title")
    let author = document.getElementById("author")
    addBookToLibrary(title.value, author.value, year.value)
})