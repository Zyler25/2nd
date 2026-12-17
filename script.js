
"use strict";

/* =================================
   ACCESS SCREEN
================================= */

const gate = document.getElementById("gate");
const site = document.getElementById("site");
const unlockForm = document.getElementById("unlockForm");
const secretCode = document.getElementById("secretCode");
const gateMessage = document.getElementById("gateMessage");

unlockForm.addEventListener("submit", function (e) {
    e.preventDefault();

    if (secretCode.value === "1018") {
        gate.classList.add("is-hidden");
        site.classList.remove("is-hidden");
        window.scrollTo(0, 0);
    } else {
        gateMessage.textContent = "Wrong code. Try again, baby.";
        secretCode.value = "";
    }
});


/* =================================
   CURSOR GLOW
================================= */

const cursorGlow = document.getElementById("cursorGlow");

document.addEventListener("mousemove", function (e) {
    if (cursorGlow) {
        cursorGlow.style.left = e.clientX + "px";
        cursorGlow.style.top = e.clientY + "px";
    }
});


/* =================================
   MUSIC PLAYER
================================= */

const songs = [
    {
        title: "DILAW",
        artist: "MAKI",
        file: "Maki - Dilaw (Lyrics).mp3."
    },
    {
        title: "NGITI",
        artist: "THE JUANS",
        file: "Ngiti - The Juans (Official Lyric Video).mp3"
    },
    {
        title: "AKO NA LANG",
        artist: "THE JUANS",
        file: "Ako Na Lang - The Juans (Official Lyric Video).mp3"
    }
];

const audio = new Audio();
audio.preload = "metadata";

let currentSong = -1;

const songButtons = document.querySelectorAll(".track[data-song]");
const nowPlaying = document.getElementById("nowPlaying");
const nowArtist = document.getElementById("nowArtist");
const playPause = document.getElementById("playPause");
const previousSong = document.getElementById("previousSong");
const nextSong = document.getElementById("nextSong");
const musicProgress = document.getElementById("musicProgress");
const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");
const playerMessage = document.getElementById("playerMessage");
const recordDisc = document.getElementById("recordDisc");

function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const remaining = Math.floor(seconds % 60);

    return minutes + ":" + String(remaining).padStart(2, "0");
}

function updatePlayer() {
    playPause.textContent = audio.paused ? "▶" : "Ⅱ";

    recordDisc.classList.toggle("playing", !audio.paused);

    songButtons.forEach(function (button, index) {
        const active = index === currentSong;

        button.classList.toggle("active", active);

        const icon = button.querySelector(".track-play");
        const label = button.querySelector(".track-type");

        if (icon) {
            icon.textContent = active && !audio.paused ? "Ⅱ" : "▶";
        }

        if (label) {
            label.textContent = active && !audio.paused ? "PLAYING" : "PLAY ↗";
        }
    });
}

async function playSong(index) {
    if (index < 0 || index >= songs.length) return;

    currentSong = index;

    const selected = songs[index];

    audio.pause();
    audio.src = selected.file;
    audio.load();

    nowPlaying.textContent = selected.title;
    nowArtist.textContent = selected.artist;

    musicProgress.value = 0;
    currentTime.textContent = "0:00";
    duration.textContent = "0:00";

    playerMessage.textContent = "Loading song...";

    updatePlayer();

    try {
        await audio.play();
        playerMessage.textContent = "Now playing directly on our website.";
    } catch (error) {
        playerMessage.textContent =
            "Unable to play. Check the MP3 filename and music folder.";
    }

    updatePlayer();
}

songButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const index = Number(button.dataset.song);

        if (index === currentSong && !audio.paused) {
            audio.pause();
            playerMessage.textContent = "Song paused.";
            updatePlayer();
        } else {
            playSong(index);
        }
    });
});

playPause.addEventListener("click", function () {
    if (currentSong === -1) {
        playSong(0);
        return;
    }

    if (audio.paused) {
        audio.play()
            .then(function () {
                playerMessage.textContent = "Now playing directly on our website.";
                updatePlayer();
            })
            .catch(function () {
                playerMessage.textContent = "Unable to play this audio file.";
            });
    } else {
        audio.pause();
        playerMessage.textContent = "Song paused.";
        updatePlayer();
    }
});

previousSong.addEventListener("click", function () {
    if (currentSong === -1) {
        playSong(0);
    } else {
        playSong((currentSong - 1 + songs.length) % songs.length);
    }
});

nextSong.addEventListener("click", function () {
    if (currentSong === -1) {
        playSong(0);
    } else {
        playSong((currentSong + 1) % songs.length);
    }
});

audio.addEventListener("timeupdate", function () {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
        musicProgress.value = (audio.currentTime / audio.duration) * 100;
        currentTime.textContent = formatTime(audio.currentTime);
    }
});

audio.addEventListener("loadedmetadata", function () {
    duration.textContent = formatTime(audio.duration);
});

musicProgress.addEventListener("input", function () {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime =
            (musicProgress.value / 100) * audio.duration;
    }
});

audio.addEventListener("ended", function () {
    playSong((currentSong + 1) % songs.length);
});

audio.addEventListener("error", function () {
    playerMessage.textContent =
        "Audio file not found: " + songs[currentSong]?.file;
    updatePlayer();
});


/* =================================
   HEADER MUSIC BUTTON
================================= */

const musicToggle = document.getElementById("musicToggle");

musicToggle.addEventListener("click", function () {
    document.getElementById("soundtrack").scrollIntoView({
        behavior: "smooth"
    });

    if (currentSong === -1) {
        playerMessage.textContent = "Choose a song to begin.";
    } else {
        playPause.click();
    }
});


/* =================================
   MEMORY WALL / LIGHTBOX
================================= */

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

document.querySelectorAll(".memory-card").forEach(function (card) {
    card.addEventListener("click", function () {
        lightboxImage.src = card.dataset.image;
        lightbox.classList.add("active");
    });
});

function closeImage() {
    lightbox.classList.remove("active");
    lightboxImage.src = "";
}

closeLightbox.addEventListener("click", closeImage);

lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) {
        closeImage();
    }
});

document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
        closeImage();
    }
});


/* =================================
   COUPLE QUIZ
================================= */

const questions = [
    {
        question: "Where did we first meet?",
        options: [
            "At an inuman",
            "At school",
            "At a coffee shop",
            "At a birthday party"
        ],
        answer: 0
    },
    {
        question: "What happened on October 10?",
        options: [
            "Our first date",
            "We went to a concert",
            "We had our first trip",
            "We celebrated a birthday"
        ],
        answer: 1
    },
    {
        question: "Which artists did we see at the concert?",
        options: [
            "Ben&Ben",
            "December Avenue",
            "Maki and The Juans",
            "Moira"
        ],
        answer: 2
    },
    {
        question: "When did we officially become us?",
        options: [
            "October 9",
            "October 10",
            "October 18",
            "November 18"
        ],
        answer: 2
    },
    {
        question: "What are we celebrating on December 18?",
        options: [
            "Our first date",
            "Our second monthsary",
            "Our first anniversary",
            "Our first week"
        ],
        answer: 1
    }
];

let questionIndex = 0;
let score = 0;
let selectedAnswer = null;
let answered = false;

const quizProgress = document.getElementById("quizProgress");
const quizBar = document.getElementById("quizBar");
const quizQuestion = document.getElementById("quizQuestion");
const quizOptions = document.getElementById("quizOptions");
const quizFeedback = document.getElementById("quizFeedback");
const quizNext = document.getElementById("quizNext");
const quizResult = document.getElementById("quizResult");
const quizScore = document.getElementById("quizScore");
const quizVerdict = document.getElementById("quizVerdict");
const quizAgain = document.getElementById("quizAgain");
const quizFooter = document.querySelector(".quiz-footer");

function loadQuestion() {
    const q = questions[questionIndex];

    selectedAnswer = null;
    answered = false;

    quizProgress.textContent =
        "QUESTION " + String(questionIndex + 1).padStart(2, "0") + " / 05";

    quizBar.style.width =
        (questionIndex / questions.length) * 100 + "%";

    quizQuestion.textContent = q.question;
    quizOptions.innerHTML = "";
    quizFeedback.textContent = "Choose your answer.";
    quizNext.disabled = true;
    quizNext.textContent =
        questionIndex === questions.length - 1 ? "FINISH →" : "NEXT →";

    q.options.forEach(function (option, index) {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "quiz-option";
        button.textContent = option;

        button.addEventListener("click", function () {
            if (answered) return;

            selectedAnswer = index;

            document.querySelectorAll(".quiz-option").forEach(function (item) {
                item.classList.remove("selected");
            });

            button.classList.add("selected");
            quizNext.disabled = false;
        });

        quizOptions.appendChild(button);
    });
}

quizNext.addEventListener("click", function () {
    if (selectedAnswer === null) return;

    if (!answered) {
        answered = true;

        const correct = questions[questionIndex].answer;

        document.querySelectorAll(".quiz-option").forEach(function (button, index) {
            button.disabled = true;

            if (index === correct) {
                button.classList.add("correct");
            }

            if (index === selectedAnswer && index !== correct) {
                button.classList.add("wrong");
            }
        });

        if (selectedAnswer === correct) {
            score++;
            quizFeedback.textContent = "Correct! You know our story.";
        } else {
            quizFeedback.textContent = "Not quite! Remember this one.";
        }

        quizNext.textContent =
            questionIndex === questions.length - 1 ? "SEE RESULT →" : "CONTINUE →";

        return;
    }

    questionIndex++;

    if (questionIndex < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    quizBar.style.width = "100%";
    quizProgress.textContent = "QUIZ COMPLETED";

    quizQuestion.classList.add("is-hidden");
    quizOptions.classList.add("is-hidden");
    quizFooter.classList.add("is-hidden");

    quizResult.classList.remove("is-hidden");

    quizScore.textContent = score + " / 5";

    if (score === 5) {
        quizVerdict.textContent = "Perfect score! You know our story by heart.";
    } else if (score >= 3) {
        quizVerdict.textContent = "Not bad! You know most of our little universe.";
    } else {
        quizVerdict.textContent = "Looks like we need to revisit our memories.";
    }
}

function restartQuiz() {
    questionIndex = 0;
    score = 0;
    selectedAnswer = null;
    answered = false;

    quizQuestion.classList.remove("is-hidden");
    quizOptions.classList.remove("is-hidden");
    quizFooter.classList.remove("is-hidden");
    quizResult.classList.add("is-hidden");

    loadQuestion();
}

quizAgain.addEventListener("click", restartQuiz);
loadQuestion();


/* =================================
   MESSAGE VAULT
================================= */

const vaultCards = document.querySelectorAll(".vault-card");
const messageReveal = document.getElementById("messageReveal");
const messageTitle = document.getElementById("messageTitle");
const revealedMessage = document.getElementById("revealedMessage");
const closeMessage = document.getElementById("closeMessage");

vaultCards.forEach(function (card) {
    card.addEventListener("click", function () {
        messageTitle.textContent = card.dataset.title;
        revealedMessage.textContent = card.dataset.message;

        messageReveal.classList.remove("is-hidden");

        messageReveal.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
});

closeMessage.addEventListener("click", function () {
    messageReveal.classList.add("is-hidden");
});


/* =================================
   FUTURE QUEST CHECKLIST
================================= */

const questItems = document.querySelectorAll(".quest-item input");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

let savedProgress = [];

try {
    savedProgress = JSON.parse(
        localStorage.getItem("zyChardyQuest") || "[]"
    );

    if (!Array.isArray(savedProgress)) {
        savedProgress = [];
    }
} catch (error) {
    savedProgress = [];
}

questItems.forEach(function (item, index) {
    item.checked = savedProgress.includes(index);

    item.addEventListener("change", updateProgress);
});

function updateProgress() {
    let completed = [];

    questItems.forEach(function (item, index) {
        if (item.checked) {
            completed.push(index);
        }
    });

    localStorage.setItem(
        "zyChardyQuest",
        JSON.stringify(completed)
    );

    const percentage =
        questItems.length ? (completed.length / questItems.length) * 100 : 0;

    progressBar.style.width = percentage + "%";

    progressText.textContent =
        completed.length + " / " + questItems.length + " COMPLETED";
}

updateProgress();


/* =================================
   RANDOM DATE GENERATOR
================================= */

const dateIdeas = [
    {
        title: "Sunset mission.",
        description: "Find a good spot, watch the sunset, and take pictures together."
    },
    {
        title: "Food trip.",
        description: "Try a place neither of you has visited before."
    },
    {
        title: "Photobooth date.",
        description: "Dress up, take silly pictures, and keep the photo strip."
    },
    {
        title: "Movie night.",
        description: "Pick a movie, prepare snacks, and enjoy a cozy night."
    },
    {
        title: "Playlist exchange.",
        description: "Choose five songs each and explain why you chose them."
    },
    {
        title: "Random adventure.",
        description: "Visit a new place and let the day surprise you."
    },
    {
        title: "Cook together.",
        description: "Choose a recipe and see what the two of you can make."
    },
    {
        title: "No-phone date.",
        description: "Put your phones away and enjoy each other's company."
    }
];

const dateIdea = document.getElementById("dateIdea");
const dateDescription = document.getElementById("dateDescription");
const randomDate = document.getElementById("randomDate");
const dateCount = document.getElementById("dateCount");

let dateNumber = 1;

randomDate.addEventListener("click", function () {
    const randomIndex = Math.floor(Math.random() * dateIdeas.length);
    const selected = dateIdeas[randomIndex];

    dateIdea.textContent = selected.title;
    dateDescription.textContent = selected.description;

    dateCount.textContent =
        String(dateNumber).padStart(3, "0");

    dateNumber++;
});


/* =================================
   NAVIGATION MUSIC BUTTON / SCROLL
================================= */

document.querySelectorAll(".topbar nav a").forEach(function (link) {
    link.addEventListener("click", function () {
        document.querySelector(".topbar nav")?.classList.remove("open");
    });
});
