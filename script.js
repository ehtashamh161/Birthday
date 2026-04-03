let startBtn = document.getElementById("startBtn");
let gameArea = document.getElementById("gameArea");
let box = document.getElementById("box");
let msg = document.getElementById("message");
let timerDisplay = document.getElementById("timer");
let character = document.getElementById("character");

// ✅ Your friend's name
let friendName = "Ehtasham Hussain";

let timeLeft = 10;
let timer;

// CONFETTI
function confettiBlast() {
    for (let i = 0; i < 50; i++) {
        let conf = document.createElement("div");
        conf.classList.add("confetti");
        conf.style.left = Math.random() * window.innerWidth + "px";
        conf.style.setProperty("--hue", Math.random() * 360);
        conf.style.animationDuration = (1 + Math.random() * 2) + "s";

        document.body.appendChild(conf);
        setTimeout(() => conf.remove(), 3000);
    }
}

// FLOATING HEARTS
function floatingHearts() {
    for (let i = 0; i < 10; i++) {
        let h = document.createElement("div");
        h.classList.add("heart");
        h.textContent = "❤️";
        h.style.left = Math.random() * window.innerWidth + "px";
        h.style.top = window.innerHeight - 50 + "px";
        document.body.appendChild(h);
        setTimeout(() => h.remove(), 3000);
    }
}

// FLOATING BALLOONS
function floatingBalloons() {
    let colors = ["🎈","🎈","🎈","🎈","🎈"];
    
    for (let i = 0; i < 5; i++) {
        let b = document.createElement("div");
        b.classList.add("balloon");
        b.textContent = colors[i];
        b.style.left = Math.random() * window.innerWidth + "px";
        document.body.appendChild(b);

        setTimeout(() => b.remove(), 6000);
    }
}

// GLITTER SPARKLES
function glitter() {
    for (let i = 0; i < 20; i++) {
        let s = document.createElement("div");
        s.classList.add("sparkle");
        s.style.left = Math.random() * window.innerWidth + "px";
        s.style.top = Math.random() * window.innerHeight + "px";
        document.body.appendChild(s);

        setTimeout(() => s.remove(), 1500);
    }
}

// START GAME
startBtn.onclick = () => {
    document.getElementById("start-screen").classList.add("hidden");
    gameArea.classList.remove("hidden");
    character.classList.remove("hidden");

    // Start timer
    timer = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timer);
            box.style.display = "none";
            msg.innerHTML = `⏳ Time Over!<br>But Happy Birthday to ${friendName}! 🎂🎉`;
            msg.classList.remove("hidden");
        }
    }, 1000);
};

// MOVE BOX
box.addEventListener("mouseover", () => {
    let x = Math.random() * (window.innerWidth - 100);
    let y = Math.random() * (window.innerHeight - 100);

    box.style.top = y + "px";
    box.style.left = x + "px";
});

// WIN EVENT
box.addEventListener("click", () => {
    clearInterval(timer);
    box.style.display = "none";

    confettiBlast();
    floatingHearts();
    floatingBalloons();
    glitter();

    msg.innerHTML = `
        🎉 HAPPY BIRTHDAY ${friendName}! 🎉<br><br>
        🥳 You Won The Challenge! 💖
    `;
    msg.classList.remove("hidden");
});