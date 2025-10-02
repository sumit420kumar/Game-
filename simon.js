let gameSeq = [];
let userSeq = [];
let btns = ["red", "yellow", "blue", "green"];

let started = false;
let level = 0;
let h3 = document.querySelector("h3");
let h2 = document.querySelector("h2");
document.addEventListener("keypress", function () {
    if (started == false) {
        console.log("game is started");
        started = true;
        levelup();

    }
});

function gameflash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);
}

function userflash(btn) {
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 250);
}

function levelup() {
    userSeq = [];
    level++;
    h2.innerText = `Score ${level}`;

    let randidx = Math.floor(Math.random() * 3);
    let randcolor = btns[randidx]
    let randbtn = document.querySelector(`.${randcolor}`)
    gameSeq.push(randcolor);
    console.log(gameSeq);
    // console.log(randidx);
    // console.log(randbtn);
    // console.log(randcolor);
    gameflash(randbtn);
}
function checkans(idx) {
    // console.log("curr level:" + level);
    // console.log("user seq:" + userSeq);
    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length == gameSeq.length) {
            setTimeout(levelup, 500);
        }
        // console.log("same value");

    } else {
        h2.innerHTML = `Game Over! <b> Your Score is ${level}</b>.<br> Press any key for restart Game.`;
        document.querySelector("body").style.backgroundColor = "#FF0000";
        setTimeout(function () {
            document.querySelector("body").style.backgroundColor = "white";
        }, 150);
        highestScore();
        reset();

    }
}
function btnPress() {
    // console.log(this);
    let btn = this;
    userflash(btn);
    usercolor = btn.getAttribute("id");
    userSeq.push(usercolor);
    // console.log(usercolor);
    checkans(userSeq.length - 1);
}
let allbtns = document.querySelectorAll(".btn");
for (btn of allbtns) {
    btn.addEventListener("click", btnPress);
}
function reset() {
    gameSeq = [];
    userSeq = [];
    started = false;
    level = 0;

}
function highestScore() {
    let highScore = localStorage.getItem("level");
    if (!highScore || level > highScore) {
        localStorage.setItem("level", level);
        highScore = level;
    }
    h3.innerHTML = `High Score: <b>${highScore}</b>`;
}