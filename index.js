// Page navigation
function goNext() {
  window.location.href = "about.html";
}

// Typewriter message on reveal page
const message = "You are my favorite feeling.\nMy safe place.\nWill you be My Valentine. 💕";
let i = 0;

const typeTarget = document.getElementById("typeText");

if (typeTarget) {
  function typeEffect() {
    if (i < message.length) {
      typeTarget.innerHTML += message[i] === "\n" ? "<br>" : message[i];
      i++;
      setTimeout(typeEffect, 50);
    }
  }
  typeEffect();
}

// Floating hearts
setInterval(() => {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerText = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.bottom = "-20px";
  heart.style.animationDuration = (4 + Math.random() * 3) + "s";
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 7000);
}, 500);
