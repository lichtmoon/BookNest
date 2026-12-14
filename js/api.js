import { renderBookList, clearBookList } from "./book.js"



let currentRequestId = 0;



export function bookAPI(searchValue, bookContainerSection) {
  const apiURL = `https://openlibrary.org/search.json?q=${encodeURIComponent(searchValue.trim())}`

  clearBookList(bookContainerSection)
  
  const message = document.createElement("p")
  message.classList.add("message")
  message.textContent = "Loading books..."

  bookContainerSection.appendChild(message)

  
  currentRequestId++;
  const requestId = currentRequestId;

  fetch(apiURL)
  .then(response => {
    if(!response.ok) {
      throw new Error("Something went wrong!")
    }
    return response.json();
  })

  .then(data => {
     if(requestId !== currentRequestId) {
         return;
    }

    clearBookList(bookContainerSection)
    console.log("data", data)


    if(data.docs.length === 0) {
      message.textContent = "No books found"
    
      bookContainerSection.appendChild(message)
    } else {
      data.docs.forEach((book) => {
      renderBookList(book, bookContainerSection);
    });
    }
  })

  .catch(error => {
     if(requestId !== currentRequestId) {
         return;
    }
    
    clearBookList(bookContainerSection)
    console.log(error)
    message.textContent = "Something went wrong. Please try again."

    bookContainerSection.appendChild(message);
  })
}



console.log()