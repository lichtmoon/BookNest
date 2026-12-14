import { bookAPI } from "./api.js"
import { clearBookList } from "./book.js"


const navigationBtn = document.querySelectorAll(".nav-btn")
const pages = document.querySelectorAll(".pages")
const searchInput = document.querySelector(".search-input")
const bookContainerSection = document.querySelector(".book-container-section")


function navPage(nav) {

  pages.forEach((page) => {
    const pageDataset = page.dataset.page;

    if(pageDataset === nav) {
      page.classList.add("show")
      page.classList.remove("hide")
    } else {
       page.classList.remove("show")
      page.classList.add("hide")
    }
  })



 

  navigationBtn.forEach((link) => {
    const navDataset = link.dataset.page;

    if(navDataset === nav) {
      link.classList.add("active")
    } else {
      link.classList.remove("active")
    }
  })
}


navigationBtn.forEach((link) => {
  link.addEventListener("click", ()=> {
      navPage(link.dataset.page)
  })
})


let searchTimer;


searchInput.addEventListener("input", ()=> {
  clearBookList(bookContainerSection)
  clearTimeout(searchTimer)

  const searchValue = searchInput.value.toLowerCase();

  if(searchValue.trim() === "") {

    const message = document.createElement("p")
      message.classList.add("message")
      message.textContent = "Search for a book to get started"
    
    
      bookContainerSection.appendChild(message)
  } else {
    searchTimer = setTimeout(() => {
       bookAPI(searchValue, bookContainerSection)
    }, 500)
   
  }
  
})



















































/* function navPage(nav) {

  pages.forEach((page, index) => {
    if(pagesName[index] === nav) {
      page.classList.add("show")
      page.classList.remove("hide")
    } else {
      page.classList.remove("show")
      page.classList.add("hide")

    }
}) 

   if(nav === "discover") {
    discoverPage.classList.remove("hide")
    discoverNav.classList.add('active')
    readingListPage.classList.remove("show")
    readingListNav.classList.remove("active")

    statisticsPage.classList.remove("show")
    statisticsNav.classList.remove("active")
  } 

  if(nav === "readingList") {
    readingListPage.classList.add("show")
    readingListNav.classList.add("active")

    discoverPage.classList.add("hide")
    discoverNav.classList.remove('active')

    statisticsPage.classList.remove("show")
    statisticsNav.classList.remove("active")

  }

  if(nav === "statistics") {
    statisticsPage.classList.add("show")
    statisticsNav.classList.add("active")

    readingListPage.classList.remove("show")
    readingListNav.classList.remove("active")
    discoverPage.classList.add("hide")
    discoverNav.classList.remove('active')
     
  } 
} */



