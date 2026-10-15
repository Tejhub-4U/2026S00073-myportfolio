// greeting
const hours = new Date().getHours();
let time;
if (hours < 12) {
    time = "Morning";
} else if (hours < 18) {
    time = "Afternoon";
} else {
    time = "evening";
}
const greetingElement = document.querySelector("#greeting");
greetingElement.textContent = `Good${time}`;
