var ans;
var startTime, interval;
var isGameRunning = false;

function generate() {
    var digits = parseInt(document.getElementById("digitCount").value, 10);
    var min = Math.pow(10, digits - 1);
    var max = Math.pow(10, digits) - 1;
    var one = Math.floor(Math.random() * (max - min + 1)) + min;
    var two = Math.floor(Math.random() * (max - min + 1)) + min;
    var operation = document.getElementById("operation").value;

    if (operation === "mixed") {
        operation = Math.random() < 0.5 ? "addition" : "subtraction";
    }

    if (operation === "subtraction" && two > one) {
        var temp = one;
        one = two;
        two = temp;
    }

    if (operation === "addition") {
        ans = one + two;
    } else {
        ans = one - two;
    }

    document.getElementById("sum").textContent =
        one + (operation === "addition" ? " + " : " - ") + two;
    document.getElementById("result").innerHTML = "";
    document.getElementById("userAnswer").value = "";
    document.getElementById("userAnswer").focus();

    startStopwatch();
    isGameRunning = true;
}

function reveal() {
    if (!isGameRunning) {
        generate();
    }
}

function startStopwatch() {
    startTime = new Date().getTime();
    interval = setInterval(function () {
        var elapsed = (new Date().getTime() - startTime) / 1000;
        document.getElementById("stopwatch").innerHTML = "Time: " + elapsed.toFixed(2) + " seconds";
    }, 100);
}

function stopStopwatch() {
    clearInterval(interval);
    var endTime = new Date().getTime();
    var elapsed = (endTime - startTime) / 1000;
    document.getElementById("stopwatch").innerHTML = "Time: " + elapsed.toFixed(2) + " seconds";
}

function resetPractice() {
    clearInterval(interval);
    interval = null;
    isGameRunning = false;
    document.getElementById("stopwatch").textContent = "Time: 0.00 seconds";
    document.getElementById("sum").textContent = 'Click "Reveal" to Start';
    document.getElementById("userAnswer").value = "";
    document.getElementById("result").textContent = "";
}

function checkAnswer() {
    if (isGameRunning) {
        var userAnswer = parseInt(document.getElementById("userAnswer").value);
        if (userAnswer === ans) {
            document.getElementById("result").innerHTML = "Correct!";
            stopStopwatch(); // Stop stopwatch when correct
            isGameRunning = false; // Mark game as ended
        } else {
            document.getElementById("result").innerHTML = "Incorrect, try again!";
        }
    } else {
        document.getElementById("result").innerHTML = "Click 'Reveal' to start a new problem!";
    }
}

document.getElementById("digitCount").addEventListener("change", resetPractice);
document.getElementById("operation").addEventListener("change", resetPractice);

document.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        if (isGameRunning) {
            checkAnswer();
        } else {
            reveal();
        }
    }
    if (event.key === " ") {
        reveal(); // Trigger reveal when "Space" is pressed
        event.preventDefault(); // Prevent default spacebar behavior (scrolling)
    }
});
