
function openSurprise() {
    const message = document.getElementById("message");

    if (message.classList.contains("hidden")) {
        message.classList.remove("hidden");

        document.querySelector("button").innerHTML =
            "Surprise Opened! ❤️";

        createConfetti();
    }
}

// Floating hearts
function createHeart() {
    const heart = document.createElement("div");

    heart.classList.add("heart");

    const emojis = ["❤️", "💕", "💖", "💗", "💘"];

    heart.innerHTML =
        emojis[Math.floor(Math.random() * emojis.length)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.animationDuration =
        (3 + Math.random() * 3) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

setInterval(createHeart, 500);

// Birthday confetti
function createConfetti() {
    for (let i = 0; i < 70; i++) {
        const confetti = document.createElement("div");

        confetti.innerHTML = "✨";
        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-20px";
        confetti.style.fontSize = "20px";
        confetti.style.pointerEvents = "none";
        confetti.style.zIndex = "1000";

        document.body.appendChild(confetti);

        const duration = 2000 + Math.random() * 2000;

        confetti.animate([
            { transform: "translateY(0) rotate(0deg)", opacity: 1 },
            { transform: `translateY(100vh) rotate(720deg)`, opacity: 0 }
        ], {
            duration: duration,
            easing: "ease-out"
        });

        setTimeout(() => {
            confetti.remove();
        }, duration);
    }
}
