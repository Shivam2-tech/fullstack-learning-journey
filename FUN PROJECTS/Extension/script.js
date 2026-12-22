let w = document.getElementById("word");
let c = document.getElementById("score");
let inp = document.getElementById("inp");
let time = document.getElementById("timer");
let btn = document.getElementById("start");
let WPMdisplay = document.getElementById("WPM");
let accuracyDisplay = document.getElementById("accuracy");

let totalChars = 0;
let correctChars = 0;
let previousInput = "";

let timer = 30;
let timerId = null;
let playing = false;

let words = ["c"
];

let currentWord = "";
let score = 0;
// START GAME
function startGame() {

    // Stop previous timer if running
    clearInterval(timerId);

    WPM = 0;
    score = 0;
    totalChars = 0;
    correctChars = 0;
    timer = 30;
    playing = true;

    c.textContent = "Score: 0";
    time.textContent = timer;
    accuracyDisplay.textContent = "Accuracy: 0%";

    inp.value = "";
    previousInput = "";
    inp.disabled = false;
    inp.focus();

    btn.disabled = true;

    getRandom();

    timerId = setInterval(() => {

        timer--;
        time.textContent = timer;
        let elapsed = 30 - timer;



        if (elapsed > 0) {
            let WPM = Math.round(score * (60 / elapsed));
            WPMdisplay.textContent = "WPM:" + WPM + "";
        }
        if (timer === 0) {

            clearInterval(timerId);

            playing = false;

            w.textContent = "GAME OVER";

            inp.disabled = true;
            btn.disabled = false;
        }

    }, 1000);
}


// GENERATE RANDOM WORD
function getRandom() {

    const i = Math.floor(Math.random() * words.length);

    currentWord = words[i];

    w.textContent = currentWord;
}


// CHECK USER INPUT
inp.addEventListener("input", () => {

    if (!playing) return;

    const value = inp.value;
    let start = 0;

    while (
        start < previousInput.length &&
        start < value.length &&
        previousInput[start] === value[start]
    ) {
        start++;
    }

    let oldEnd = previousInput.length;
    let newEnd = value.length;

    while (
        oldEnd > start &&
        newEnd > start &&
        previousInput[oldEnd - 1] === value[newEnd - 1]
    ) {
        oldEnd--;
        newEnd--;
    }

    const inserted = value.slice(start, newEnd);
    for (let i = 0; i < inserted.length; i++) {
        totalChars++;
        if (inserted[i] === currentWord[start + i]) {
            correctChars++;
        }
    }

    const accuracy = totalChars === 0
        ? 0
        : Math.round((correctChars / totalChars) * 100);
    accuracyDisplay.textContent = "Accuracy: " + accuracy + "%";
    previousInput = value;

    if (inp.value.trim() === currentWord) {

        score++;

        c.textContent = "Score: " + score;

        inp.value = "";
        previousInput = "";
        getRandom();
    }

});


// START BUTTON
btn.addEventListener("click", startGame);


// INITIAL STATE
inp.disabled = true;
btn.disabled = false;