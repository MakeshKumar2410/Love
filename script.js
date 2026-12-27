
const screens = document.querySelectorAll(".screen");

function showScreen(id) {
    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// Floating hearts, butterflies and sparkles

const symbols = [
    "💗", "💕", "💙", "❤️", "💖",
    "✨", "🦋", "♡", "♥", "🌸", "💫"
];

function createFloatingSymbol() {
    const container = document.getElementById("floating-container");
    const symbol = document.createElement("span");

    symbol.className = "floating";
    symbol.innerHTML =
        symbols[Math.floor(Math.random() * symbols.length)];

    symbol.style.left = Math.random() * 100 + "vw";
    symbol.style.fontSize = (15 + Math.random() * 22) + "px";
    symbol.style.animationDuration = (5 + Math.random() * 6) + "s";

    container.appendChild(symbol);

    setTimeout(() => {
        symbol.remove();
    }, 11000);
}

setInterval(createFloatingSymbol, 350);


// Envelope animation

function startJourney() {
    const envelope = document.querySelector(".envelope");

    envelope.classList.add("open");

    setTimeout(() => {
        showScreen("questions");
    }, 1200);
}


// Romantic questions


const questions = [
    {
        question: "Do you know how beautiful your smile is? 🥹",
        answers: ["Yes 😁", "Not really 🙈"],
        response: "I wish you could see yourself through my eyes! 💙"
    },
    {
        question: "Can you guess who thinks about you every day? 💭",
        answers: ["Someone special ❤️", "I don't know 🤭"],
        response: "A little hint... that person is thinking about you right now! 🥰"
    },
    {
        question: "Do you know that someone is planning a little surprise for you? 🎁",
        answers: ["Really? 😍", "I'm curious!"],
        response: "Hehe! You're getting closer to the surprise! 💗"
    },
    {
        question: "Are you ready to hear something straight from someone's heart? 💌",
        answers: ["Yes, tell me!", "I'm waiting! 🥰"],
        response: "Take a deep breath... something special is waiting for you! ❤️"
    }
];


let currentQuestion = 0;

function loadQuestion() {
    const q = questions[currentQuestion];

    document.getElementById("questionText").textContent = q.question;

    document.getElementById("questionCount").textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    document.getElementById("progressBar").style.width =
        ((currentQuestion + 1) / questions.length * 100) + "%";

    document.getElementById("responseText").textContent = "";

    const buttons = document.getElementById("answerButtons");

    buttons.innerHTML = "";

    q.answers.forEach(answer => {
        const button = document.createElement("button");

        button.textContent = answer;
        button.onclick = () => answerQuestion(answer);

        buttons.appendChild(button);
    });
}

function answerQuestion(answer) {
    const q = questions[currentQuestion];

    document.getElementById("responseText").textContent =
        q.response;

    const buttons = document.querySelectorAll(
        "#answerButtons button"
    );

    buttons.forEach(button => button.disabled = true);

    setTimeout(() => {
        currentQuestion++;

        if (currentQuestion < questions.length) {
            loadQuestion();
        } else {
            showScreen("photoScreen");
        }
    }, 1800);
}


// Photo section

function showLetter() {
    showScreen("letterScreen");
    typeLetter();
}


// Typing animation for love letter

const loveMessage = `I don't know where to begin...

But I want you to know something.

Your smile makes my day brighter.
Your happiness matters to me.
Even the smallest conversations with you
can become my favourite memories.

I may not have the perfect words,
but every word comes from my heart.

You are someone truly special to me.

And today, I want to ask you something... ❤️`;

let letterIndex = 0;

function typeLetter() {
    const messageElement =
        document.getElementById("typedMessage");

    const nextButton =
        document.getElementById("letterNext");

    messageElement.textContent = "";
    nextButton.style.display = "none";
    letterIndex = 0;

    const typing = setInterval(() => {
        messageElement.textContent += loveMessage.charAt(letterIndex);

        letterIndex++;

        if (letterIndex >= loveMessage.length) {
            clearInterval(typing);
            nextButton.style.display = "inline-block";
        }

    }, 45);
}


// Final proposal

function showProposal() {
    showScreen("proposal");
}


// YES button celebration

function sayYes() {
    showScreen("celebration");

    // Create lots of celebration hearts
    for (let i = 0; i < 70; i++) {
        setTimeout(() => {
            createCelebrationHeart();
        }, i * 45);
    }

    // Additional sparkle symbols
    for (let i = 0; i < 35; i++) {
        setTimeout(() => {
            createFloatingSymbol();
        }, i * 100);
    }
}


function createCelebrationHeart() {
    const heart = document.createElement("div");

    heart.innerHTML = symbols[
        Math.floor(Math.random() * symbols.length)
    ];

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "-50px";
    heart.style.fontSize = (20 + Math.random() * 30) + "px";
    heart.style.zIndex = "20";
    heart.style.pointerEvents = "none";

    document.body.appendChild(heart);

    const duration = 2500 + Math.random() * 2500;

    heart.animate([
        {
            transform: "translateY(0) rotate(0deg)",
            opacity: 1
        },
        {
            transform: `translateY(${window.innerHeight + 100}px) rotate(360deg)`,
            opacity: 0
        }
    ], {
        duration: duration,
        easing: "ease-in"
    });

    setTimeout(() => heart.remove(), duration);
}


// If she wants time to think

function sayNo() {
    document.getElementById("proposalResponse").textContent =
        "Take your time, there's no pressure. Your happiness matters most. 💙";
}


// Background music

const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

let musicPlaying = false;

async function toggleMusic() {
    if (!musicPlaying) {
        try {
            await music.play();
            musicPlaying = true;
            musicBtn.textContent = "♫ Music ON";
        } catch (error) {
            musicBtn.textContent = "Music unavailable";
        }
    } else {
        music.pause();
        musicPlaying = false;
        musicBtn.textContent = "♫ Music";
    }
}


// Tiny hearts when clicking the page

document.addEventListener("click", function(event) {
    if (event.target.closest("button") ||
        event.target.closest(".envelope")) {
        return;
    }

    const heart = document.createElement("span");

    heart.textContent = "💗";
    heart.style.position = "fixed";
    heart.style.left = event.clientX + "px";
    heart.style.top = event.clientY + "px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "30";
    heart.style.fontSize = "23px";

    document.body.appendChild(heart);

    heart.animate([
        {
            transform: "translateY(0) scale(0.5)",
            opacity: 1
        },
        {
            transform: "translateY(-70px) scale(1.5)",
            opacity: 0
        }
    ], {
        duration: 900
    });

    setTimeout(() => heart.remove(), 900);
});


// Initialize

loadQuestion();
