const heading = document.querySelector("h1")
heading.textContent = "Welcome to JavaScript DOM"

heading.style.color = "blue"
heading.classList.add("highlight")
heading.classList.toggle("highlight")
heading.classList.remove("highlight")

const imageAttribute = document.querySelector("img")
imageAttribute.alt = "long luxurious bus"


const myList = document.querySelector("ul")
const listItem = document.createElement("li")
listItem.textContent = "item 1"
myList.append(listItem)

