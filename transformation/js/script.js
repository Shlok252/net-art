const button = document.getElementById("magic-button");
const headline = document.getElementById("headline");
const subtext = document.getElementById("subtext");

button.addEventListener("click", function () {
document.body.classList.add("party");
headline.textContent = "IT'S PARTY TIME!";
subtext.textContent = "The meeting is cancelled. Dance instead.";
button.textContent = "Yay!";
});