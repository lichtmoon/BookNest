
const bookModalOverlay = document.querySelector(".book-modal-overlay")
const closeModal = document.querySelector(".close-modal")



export function renderBookList(item, bookContainerSection) {
  const bookContainer = document.createElement("div")
  bookContainer.classList.add("book-container")

  const imgCard = document.createElement("div")
  imgCard.classList.add("img-card")

  const img = document.createElement("img");
  img.classList.add("img")

  if(!item.cover_i) {
    img.src = "img/logo-book.png"
  } else {
    img.src = `https://covers.openlibrary.org/b/id/${item.cover_i}-M.jpg`
  }


  const bookContent = document.createElement("div")
  bookContent.classList.add("book-content")

  const bookTitle = document.createElement("h3")
  bookTitle.classList.add("book-title")
  bookTitle.textContent = item.title

  const bookAuthor = document.createElement("p")
  bookAuthor.classList.add("book-author")

  if(!item.author_name || item.author_name.length === 0) {
    bookAuthor.textContent = "No author available"
  } else {
    bookAuthor.textContent = item.author_name[0]
  }
  

  const bookPublish= document.createElement("span")
  bookPublish.classList.add("book-publish")

    if(!item.first_publish_year) {
    bookPublish.textContent = "No publish date available"
  } else {
    bookPublish.textContent = item.first_publish_year
  }


  const line = document.createElement("div")
  line.classList.add("line")

  const bookBtn = document.createElement("div");
  bookBtn.classList.add("book-btn")

  const viewDetailsBtn = document.createElement("button");
  viewDetailsBtn.textContent = "View details"
  viewDetailsBtn.classList.add("view-details-btn")

  viewDetailsBtn.addEventListener("click", ()=> {
    bookModalOverlay.classList.add("show")
  })

  const addListBtn = document.createElement("button");
  addListBtn.textContent = "+ Add to List"
  addListBtn.classList.add("add-list-btn")


  imgCard.appendChild(img)
  bookContainer.appendChild(imgCard)

  bookContent.appendChild(bookTitle)
  bookContent.appendChild(bookAuthor)
  bookContent.appendChild(bookPublish)
  bookContainer.appendChild(bookContent)

  bookContainer.appendChild(line)

  bookBtn.appendChild(viewDetailsBtn)
  bookBtn.appendChild(addListBtn)
  bookContainer.appendChild(bookBtn)

  bookContainerSection.appendChild(bookContainer)
}


export function clearBookList(bookContainerSection) {
  bookContainerSection.innerHTML ="";
}


closeModal.addEventListener("click", ()=> {
  bookModalOverlay.classList.remove("show")
})


function showBookDetails(book) {

  
}