const message = document.getElementById("message");

function changeText() {
  message.textContent = "You clicked the button!";
  message.style.color = "royalblue";
  console.log("Button clicked");
}

document.getElementById("myButton").addEventListener("click", changeText);