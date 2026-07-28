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
// TYPING TEXT
// ==========================

const message =
`From the moment I met you,
my life became more beautiful.

Every smile...
Every memory...
Every second with you
means everything to me.

I don't want forever with anyone else.

Will you marry me? ❤️`;

let index = 0;

function typeWriter() {

    if (index < message.length) {

        typing.innerHTML += message.charAt(index);

        index++;

        setTimeout(typeWriter, 45);

    }

}

// ==========================
// START
// ==========================

startBtn.onclick = () => {

    startScreen.classList.add("hidden");

    proposal.classList.remove("hidden");

    music.play().catch(() => {
        console.log("Music playback requires user interaction.");
    });

    typeWriter();

}

// ==========================
// YES BUTTON
// ==========================

yesBtn.onclick = () => {

    proposal.classList.add("hidden");

    celebration.classList.remove("hidden");

    createHearts();

}

// ==========================
// NO BUTTON
// ==========================

let moveCount = 0;

function moveButton() {

    if (moveCount >= 8) {
        return;
    }

    const x = Math.random() * (window.innerWidth - 160);

    const y = Math.random() * (window.innerHeight - 80);

    noBtn.style.position = "fixed";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

    moveCount++;

}

noBtn.addEventListener("mouseover", moveButton);
noBtn.addEventListener("touchstart", moveButton);

// ==========================
// HEART RAIN
// ==========================

function createHearts() {

    setInterval(() => {

        const heart = document.createElement("div");

        heart.innerHTML = "❤️";

        heart.style.position = "fixed";

        heart.style.left = Math.random() * window.innerWidth + "px";

        heart.style.top = "-20px";

        heart.style.fontSize = (20 + Math.random() * 40) + "px";

        heart.style.animation = "fall 5s linear forwards";

        document.body.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, 5000);

    }, 150);

}

// ==========================
// HEART FALL STYLE
// ==========================

const style = document.createElement("style");

style.innerHTML = `

@keyframes fall{

0%{

transform:translateY(0);

opacity:1;

}

100%{

transform:translateY(120vh);

opacity:0;

}

}

`;

document.head.appendChild(style);