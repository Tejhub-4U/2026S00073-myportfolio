//Greeting

const hours = new Date().getHours();
let time;
if (hours < 12) {
    time = "Morning";
} else if (hours < 18) {
    time = "Afternoon";
} else {
    time = "evening";
}
const greetingElement = document.querySelector("#Greeting");
greetingElement.textContent = `Good ${time}`;

//Year

const yearSpan = document.querySelector("#year");
const currentYear = new Date().getFullYear();
yearSpan.textContent =  `    ${currentYear}  My website.All rights reserved`;

document.querySelector('h1').addEventListener('click',function() {
 
    console.log("someone poked on your heading")

})

const heading1 = document.querySelector('h1');

heading1.addEventListener('click',function (event) {
    console.log(`you clicked:`, event.target.textContent)
    heading1.classList.toggle('clicked-demo')
})