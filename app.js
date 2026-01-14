var minutes = 0;
var seconds = 0;
var milliseconds = 0;
var timer = null;

var display = document.getElementById("display");

function start() {
  if (timer !== null) {
    return;
  }

  timer = setInterval(runStopwatch, 10);
}

function runStopwatch() {
  milliseconds++;

  if (milliseconds === 100) {
    milliseconds = 0;
    seconds++;
  }

  if (seconds === 60) {
    seconds = 0;
    minutes++;
  }

  display.innerHTML =
    format(minutes) + " : " +
    format(seconds) + " : " +
    format(milliseconds);
}

function stop() {
  clearInterval(timer);
  timer = null;
}

function reset() {
  stop();
  minutes = 0;
  seconds = 0;
  milliseconds = 0;
  display.innerHTML = "00 : 00 : 00";
}

function format(value) {
  if (value < 10) {
    return "0" + value;
  } else {
    return value;
  }
}

function toggleMode() {
  if (document.body.className === "dark") {
    document.body.className = "light";
  } else {
    document.body.className = "dark";
  }
}
