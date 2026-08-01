const envelope = document.getElementById("envelope");
const hint = document.getElementById("hint");
const music = document.getElementById("bgMusic");
const closedText = "💌 Click the Envelope";
const openText = "🎉 Happy Birthday!";

const confettiColors = ["#ff9ebb", "#c9a8ff", "#ffd97a", "#a8d8ff", "#ff6f9c"];

function launchConfetti() {

    const count = 40;

    for (let i = 0; i < count; i++) {

        const piece = document.createElement("div");
        piece.classList.add("confetti-piece");

        piece.style.left = Math.random() * 100 + "vw";
        piece.style.background = confettiColors[Math.floor(Math.random() * confettiColors.length)];
        piece.style.animationDuration = 2 + Math.random() * 2 + "s";
        piece.style.animationDelay = Math.random() * 0.5 + "s";
        piece.style.width = piece.style.height = 6 + Math.random() * 6 + "px";
        piece.style.transform = `rotate(${Math.random() * 360}deg)`;

        document.body.appendChild(piece);

        // clean up after the animation finishes so the DOM doesn't fill up
        piece.addEventListener("animationend", () => piece.remove());
    }
}

function openEnvelope() {
    envelope.classList.add("open");
    hint.textContent = openText;
    hint.classList.add("lifted");
    launchConfetti();
    music.play();
}

function closeEnvelope() {
    envelope.classList.remove("open");
    hint.textContent = closedText;
    hint.classList.remove("lifted");
    music.pause();

    // reset back to page 1 for next time it's opened
    document.querySelectorAll(".card-content.page").forEach(page => page.classList.remove("active"));
    document.querySelector('.card-content.page[data-page="1"]').classList.add("active");
}

envelope.addEventListener("click", () => {
    if (envelope.classList.contains("open")) {
        closeEnvelope();
    } else {
        openEnvelope();
    }
});

// page navigation — stopPropagation so these clicks don't also trigger the envelope toggle
document.querySelectorAll(".next-page-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const current = btn.closest(".page");
        current.classList.remove("active");
        current.nextElementSibling.classList.add("active");
    });
});

document.querySelectorAll(".prev-page-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const current = btn.closest(".page");
        current.classList.remove("active");
        current.previousElementSibling.classList.add("active");
    });
});

// close button on the last page
document.querySelectorAll(".close-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
        e.stopPropagation();
        closeEnvelope();
    });
});
