const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const laps = document.getElementById("laps");

let startTime = 0;
let elapsedTime = 0;
let timer = null;
let running = false;

function updateDisplay() {
    const time = elapsedTime;

    const hours = Math.floor(time / 3600000);
    const minutes = Math.floor((time % 3600000) / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    const milliseconds = Math.floor((time % 1000) / 10);

    display.textContent =
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0") + "." +
        String(milliseconds).padStart(2, "0");
}

function tick() {
    elapsedTime = Date.now() - startTime;
    updateDisplay();
}

startBtn.addEventListener("click", () => {
    if (!running) {
        startTime = Date.now() - elapsedTime;

        timer = setInterval(tick, 10);
        running = true;
    }
});

pauseBtn.addEventListener("click", () => {
    if (running) {
        clearInterval(timer);
        tick();
        running = false;
    }
});

resetBtn.addEventListener("click", () => {
    clearInterval(timer);

    elapsedTime = 0;
    running = false;

    laps.innerHTML = "";
    updateDisplay();
});

lapBtn.addEventListener("click", () => {
    if (running || elapsedTime > 0) {
        const li = document.createElement("li");

        li.textContent =
            "Lap " + (laps.children.length + 1) +
            " — " + display.textContent;

        laps.prepend(li);
    }
});

updateDisplay();

let randomNumber =
Math.floor(Math.random() * 1300)
console.log(randomNumber)