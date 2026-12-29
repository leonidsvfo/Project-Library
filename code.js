const myLibrary = [];

// Constructor function for new books
function Book(name, author, year, status) {
    this.name = name
    this.author = author
    this.year = year
    this.status = status
    this.id = self.crypto.randomUUID()
}

// Helper function: creates new books via new Book() and pushes each book object into the array
function addBookToLibrary(name, author, year, status) {
    let book = new Book(name, author, year, status)
    myLibrary.push(book)
    showInLiberary(book)
}

// Creates elements, with attributes and textContent, for the DOM table to show the new book on the page
function showInLiberary (book) {
    let tr = document.createElement("tr")
    let removeBtn = document.createElement("button")
    let bookStatus = document.createElement("td")
    let statusBtn = document.createElement("button")
    tr.setAttribute("data-row", `${book.id}`)
    removeBtn.setAttribute("data-remove-btn", `${book.id}`)
    statusBtn.setAttribute("data-read-btn", `${book.id}`)
    bookStatus.setAttribute("data-to-read", `${book.id}`)
    removeBtn.textContent = "-"
    bookStatus.textContent = book.status
    statusBtn.textContent = "READ"
    document.querySelector("tbody").appendChild(tr)
    tr.appendChild(document.createElement("td")).textContent = book.name
    tr.appendChild(document.createElement("td")).textContent = book.author
    tr.appendChild(document.createElement("td")).textContent = book.year
    tr.appendChild(bookStatus)
    tr.appendChild(removeBtn)
    tr.appendChild(statusBtn)
}

// A button to change the book status, in the DOM and the array.
const tbody = document.getElementById('tbody')
tbody.addEventListener("click", function(event){
    const button = event.target.closest("[data-read-btn]")
    if(!button) return
    const status = document.querySelector(`[data-to-read="${button.dataset.readBtn}"]`)
    const objIndex = myLibrary.findIndex(obj => {
        return obj.id === button.dataset.readBtn
        })
    status.textContent = "read"
    myLibrary[objIndex].status = "read"
    })

// A button to remove the book from the library, DOM and the array.
tbody.addEventListener("click", function(event){
    const button = event.target.closest("[data-remove-btn]")
    if(!button) return
    const row = document.querySelector(`[data-row="${button.dataset.removeBtn}"]`)
    row.remove()
    const objIndex = myLibrary.findIndex(obj => {
        return obj.id === button.dataset.removeBtn
        })
    myLibrary.splice(objIndex, 1)
    })

// Starting books of the library
addBookToLibrary("Il nome della rosa", "Umberto Eco", 1980, 503);
addBookToLibrary("1984", "George Orwell", 1949, 328);
addBookToLibrary("Orgoglio e pregiudizio", "Jane Austen", 1813, 432);
addBookToLibrary("Lo Hobbit", "J.R.R. Tolkien", 1937, 310);

// Modal, pop up window for adding new books. It shows with the "Add Book" button
let modal = document.getElementById("myModal");
let btn = document.getElementById("myBtn");
let span = document.getElementsByClassName("close")[0];

btn.onclick = function() {modal.style.display = "flex";}
span.onclick = function() {modal.style.display = "none";}
window.onclick = function(event) {if (event.target == modal) { modal.style.display = "none";}}

document.getElementById("myForm").addEventListener("submit", function (event) {
    event.preventDefault()
    let year = document.getElementById("year")
    let title = document.getElementById("title")
    let author = document.getElementById("author")
    let status = document.getElementById("status")
    addBookToLibrary(title.value, author.value, year.value, status.value)
})