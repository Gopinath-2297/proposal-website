// ==========================
// ELEMENTS
// ==========================

const startScreen = document.getElementById("startScreen");
const proposal = document.getElementById("proposal");
const celebration = document.getElementById("celebration");

const startBtn = document.getElementById("startBtn");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const typing = document.getElementById("typing");
const music = document.getElementById("bgMusic");

// ==========================
// TYPING MESSAGE
// ==========================

const message = `

From the moment I met you,

my life became more beautiful.

Every smile...
Every memory...
Every fight...
Every laugh...
Every second with you...

means everything to me ❤️

I don't want forever with anyone else.

Will You Marry Me, Gomathy? 💍❤️

`;

let index = 0;

function typeWriter() {

    if (index < message.length) {

        typing.innerHTML += message.charAt(index);

        index++;

        setTimeout(typeWriter, 40);

    }

}

// ==========================
// START
// ==========================

startBtn.addEventListener("click", () => {

    startScreen.classList.add("hidden");

    proposal.classList.remove("hidden");

    music.volume = 0.6;

    music.play().catch(() => {});

    typeWriter();

});

// ==========================
// YES BUTTON
// ==========================

yesBtn.addEventListener("click", () => {

    proposal.classList.add("hidden");

    celebration.classList.remove("hidden");

    createHearts();

});

// ==========================
// NO BUTTON
// ==========================

const noTexts = [

"NO 😅",
"Think Again 🥺",
"Really? ❤️",
"Please...🥹",
"One More Chance 💕",
"Don't Do This 😭",
"Come On 😄",
"Please ❤️"

];

let moveCount = 0;

function moveButton(e) {

    e.preventDefault();

    // Move up to 20 times
    if (moveCount >= 20) {
        return;
    }

    const maxX = window.innerWidth - noBtn.offsetWidth - 20;
    const maxY = window.innerHeight - noBtn.offsetHeight - 20;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.position = "fixed";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";

    noBtn.innerHTML =
        noTexts[Math.floor(Math.random() * noTexts.length)];

    noBtn.style.transform =
        `rotate(${Math.random()*40-20}deg)`;

    moveCount++;

}

// Desktop
noBtn.addEventListener("mouseenter", moveButton);

// Mobile
noBtn.addEventListener("touchstart", moveButton);

// If NO is eventually clicked
noBtn.addEventListener("click", () => {

    alert("😊 Thank you for being honest. I appreciate you taking the time to look at this.");

});

// ==========================
// HEART RAIN
// ==========================

function createHearts() {

    setInterval(() => {

        const heart = document.createElement("div");

        heart.innerHTML = "❤️";

        heart.style.position = "fixed";

        heart.style.left =
            Math.random() * window.innerWidth + "px";

        heart.style.top = "-30px";

        heart.style.fontSize =
            (20 + Math.random() * 40) + "px";

        heart.style.zIndex = "999";

        heart.style.pointerEvents = "none";

        heart.style.animation =
            "fall 5s linear forwards";

        document.body.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, 5000);

    }, 120);

}

// ==========================
// HEART ANIMATION
// ==========================

const style = document.createElement("style");

style.innerHTML = `

@keyframes fall{

0%{

transform:translateY(0) rotate(0deg);

opacity:1;

}

100%{

transform:translateY(120vh) rotate(360deg);

opacity:0;

}

}

`;

document.head.appendChild(style);