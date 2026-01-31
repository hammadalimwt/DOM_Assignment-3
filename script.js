// Task 1 Start
let myImage = document.querySelector("#myImage")
let srcValue = myImage.getAttribute("src")

console.log(srcValue);
// Task 1 End

// Task 2 Start
let image = document.querySelector("#changeImg")
let changeImageBtn = document.querySelector("#chngImg")

function changeImage() {
    image.setAttribute("src", "dog.jpg")
}
// Task 2 End

// Task 3 Start
let inputField = document.querySelector("#inputField")
inputField.setAttribute("placeholder", "Enter your name")
// Task 3 End

// Task 4 Start
let disabledInput = document.querySelector("#disInput")
let enableInputBtn = document.querySelector("#enblInputBtn")
function enableInput() {
    disabledInput.removeAttribute("disabled")
}
// Task 4 End

// Task 5 Start
let paraElement = document.getElementById("para1");
console.log( paraElement.hasAttribute("class") );
// Task 5 End

// Task 6 Start
let anchorTag = document.querySelector("a")
let changeLinkBtn = document.querySelector("#changeLinkBtm")
function changeLink() {
    anchorTag.setAttribute("href", ("https://www.facebook.com/"))
    anchorTag.innerText = "Facebook"
}
// Task 6 End