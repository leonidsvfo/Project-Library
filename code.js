const myLibrary = [];

function showInLiberary (book) {
    const index = myLibrary.indexOf(book)
    let tr = document.createElement("tr")
    let bookName = document.createElement("td")
    let bookAuthor = document.createElement("td")
    let bookYear = document.createElement("td")
    let bookPages = document.createElement("td")
    let removeBtn = document.createElement("button")
    let readBtn = document.createElement("button")
    removeBtn.textContent = "X"
    readBtn.textContent = "read"
    removeBtn.addEventListener("click", function(){
        tr.remove();
        myLibrary.splice(index, 1)
        })
    bookName.textContent = book.name
    bookAuthor.textContent = book.author
    bookYear.textContent = book.year
    bookPages.textContent = book.pages
    document.querySelector("tbody").appendChild(tr)
    tr.appendChild(bookName)
    tr.appendChild(bookAuthor)
    tr.appendChild(bookYear)
    tr.appendChild(bookPages)
    tr.appendChild(removeBtn)
    tr.appendChild(readBtn)
}

function Book(name, author, year, pages) {
    this.name = name
    this.author = author
    this.year = year
    this.pages = pages
    this.id = self.crypto.randomUUID()
}

Book.prototype.read = "not readed"


function addBookToLibrary(name, author, year, pages) {
    let book = new Book(name, author, year, pages)
    myLibrary.push(book)
    showInLiberary(book)
}

addBookToLibrary("Il nome della rosa", "Umberto Eco", 1980, 503);
addBookToLibrary("1984", "George Orwell", 1949, 328);
addBookToLibrary("Orgoglio e pregiudizio", "Jane Austen", 1813, 432);
addBookToLibrary("Lo Hobbit", "J.R.R. Tolkien", 1937, 310);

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
    let pages = document.getElementById("pages")
    addBookToLibrary(title.value, author.value, year.value, pages.value)
})



    





/*buttons.addEventListener("click", function(event){
    let info = document.querySelector('[data-id]')
    console.log(info)
})
let button = document.querySelector('tr > button')
let btn1 = document.querySelector(`${button.id} === ${myLibrary[0].id}`)

for (let i = 0; i < myLibrary.length; i++){
    let id = myLibrary[i].id 
    if(`${button.id} === ${myLibrary[i].id}`){
        let tr = document.querySelector(`tr[name="${myLibrary[0].id}"]`)
        tr.remove()
}}

for (let i = 0; i < myLibrary.length; i++){
    let id = myLibrary[i].id 
    if(id === document.querySelector('[data-id=id]')){
        console.log("funziona")
}}
        
console.log(button.dataset.id)
let tr = document.querySelector('tbody > tr')
console.log(tr.dataset.id)
*/