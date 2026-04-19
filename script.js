let startTime, interval;
let elapsedTime = 0;
let running = false;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

document.getElementById("start").addEventListener("click", () => {
  if (!running) {
    startTime = Date.now() - elapsedTime;
    interval = setInterval(updateTime, 100);
    running = true;
  }
});

document.getElementById("pause").addEventListener("click", () => {
  if (running) {
    clearInterval(interval);
    elapsedTime = Date.now() - startTime;
    running = false;
  }
});

document.getElementById("reset").addEventListener("click", () => {
  clearInterval(interval);
  running = false;
  elapsedTime = 0;
  display.textContent = "00:00:00";
  laps.innerHTML = "";
});

document.getElementById("lap").addEventListener("click", () => {
  if (running) {
    const lapTime = formatTime(Date.now() - startTime);
    const li = document.createElement("li");
    li.textContent = lapTime;
    laps.appendChild(li);
  }
});

function updateTime() {
  const time = Date.now() - startTime;
  display.textContent = formatTime(time);
}

function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  const milliseconds = String(Math.floor((ms % 1000) / 10)).padStart(2, "0");
  return `${minutes}:${seconds}:${milliseconds}`;
}