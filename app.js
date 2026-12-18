const name = '서민욱';
const hour = new Date().getHours();
const greeting = document.querySelector('#greeting');
const countBox = document.querySelector('#count');
const helloButton = document.querySelector('#hello-button');
const darkButton = document.querySelector('#dark-button');
let count = 0;

function greet(name) {
  return `안녕하세요, ${name}님!`;
}

function hello(hour) {
  if (hour >= 12) {
    return '좋은 오후입니다.';
  } else {
    return '좋은 아침입니다.';
  }
}

function countUp() {
  count = count + 1;
  countBox.textContent = `클릭 ${count}회`;
}

if (greeting) {
  greeting.textContent = `${greet(name)} ${hello(hour)}`;
}

if (helloButton) {
  helloButton.addEventListener('click', function () {
    greeting.textContent = '반갑습니다. 오늘도 좋은 하루 되세요.';
    countUp();
  });
}

if (darkButton) {
  darkButton.addEventListener('click', function () {
    document.body.classList.toggle('dark');
    countUp();
  });
}

// ==========================
// 미니게임 JavaScript
// ==========================

// 1. 가위바위보
let wins = 0;
let losses = 0;
let draws = 0;

function playRPS(user) {
    const choices = ["가위", "바위", "보"];
    const computer = choices[Math.floor(Math.random() * 3)];

    let result;

    if (user === computer) {
        result = "무승부!";
        draws++;
    } else if (
        (user === "가위" && computer === "보") ||
        (user === "바위" && computer === "가위") ||
        (user === "보" && computer === "바위")
    ) {
        result = "승리했습니다! 🎉";
        wins++;
    } else {
        result = "패배했습니다!";
        losses++;
    }

    document.getElementById("rps-result").textContent =
        `나: ${user} / 컴퓨터: ${computer} → ${result}`;

    document.getElementById("rps-score").textContent =
        `승리 ${wins}회 | 패배 ${losses}회 | 무승부 ${draws}회`;
}


// 2. 반응속도 테스트
let reactionTimer;
let reactionStart = 0;
let reactionState = "idle";

function startReaction() {
    clearTimeout(reactionTimer);

    const box = document.getElementById("reaction-box");

    reactionState = "waiting";
    box.className = "reaction-box waiting";
    box.textContent = "초록색을 기다리세요!";

    document.getElementById("reaction-result").textContent =
        "준비하세요!";

    reactionTimer = setTimeout(() => {
        reactionState = "ready";
        reactionStart = performance.now();

        box.className = "reaction-box ready";
        box.textContent = "지금 클릭하세요!";
    }, Math.random() * 3000 + 2000);
}

function reactionClick() {
    const box = document.getElementById("reaction-box");

    if (reactionState === "waiting") {
        clearTimeout(reactionTimer);
        reactionState = "idle";
        box.className = "reaction-box";
        box.textContent = "너무 빨랐어요! 다시 시작하세요.";

        document.getElementById("reaction-result").textContent =
            "성급한 클릭입니다!";
    } else if (reactionState === "ready") {
        const elapsed = Math.round(performance.now() - reactionStart);

        reactionState = "idle";
        box.className = "reaction-box";
        box.textContent = "테스트 완료!";

        document.getElementById("reaction-result").textContent =
            `반응속도: ${elapsed}ms`;
    }
}
