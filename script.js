/* =====================
   SCREEN NAVIGATION
===================== */
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });
  document.getElementById(id).classList.add("active");
}

/* =====================
   🔐 ENTRY CHECK
===================== */
function checkCode() {
  const code = document.getElementById("secretCode").value;
  if (code === "xyz") { 
    showScreen("level1");
  } else {
    alert("Wrong Code. Try Again");
  }
}

/* =====================
   🎮 LEVEL 1: QUIZ
===================== */
const questions = [
  { 
    q: "What is the capital of Maharashtra?", 
    a: "Mumbai", 
    options: ["Mumbai", "Pune", "Nagpur"] 
  },
  { 
    q: "What is the capital of Rajasthan?", 
    a: "Jaipur", 
    options: ["Udaipur", "Jodhpur", "Jaipur"] 
  },
  { 
    q: "What is the capital of West Bengal?", 
    a: "Kolkata", 
    options: ["Howrah", "Kolkata", "Durgapur"] 
  }
];

const quizDiv = document.getElementById("quiz");

questions.forEach((item, index) => {
  const div = document.createElement("div");
  div.innerHTML = `<p>${item.q}</p>`;
  item.options.forEach(opt => {
    div.innerHTML += `
      <label>
        <input type="radio" name="q${index}" value="${opt}">
        <span>${opt}</span>
      </label>
    `;
  });
  quizDiv.appendChild(div);
});

document.getElementById("submitQuiz").addEventListener("click", () => {
  let score = 0;

  questions.forEach((item, index) => {
    const ans = document.querySelector(`input[name="q${index}"]:checked`);
    if (ans && ans.value === item.a) score++;
  });

  if (score >= 2) {
    showScreen("gift1");
  } else {
    document.getElementById("quizResult").innerText = "Try Again";
  }
});

/* =====================
   🎮 LEVEL 2: HEART PUZZLE
===================== */
const grid = document.getElementById("heartGrid");
const puzzleStatus = document.getElementById("puzzleStatus");

const hearts = ["❤️", "💖", "❤️", "💖", "❌", "❌", "❌", "❌", "❌"];
let found = 0;

hearts.sort(() => 0.5 - Math.random());

hearts.forEach(item => {
  const cell = document.createElement("div");

  cell.addEventListener("click", () => {
    if (cell.innerText === "") {
      cell.innerText = item;
      if (item === "❤️" || item === "💖") {
        found++;
        if (found === 4) {
          puzzleStatus.innerText = "lorem ipsum";
          setTimeout(() => showScreen("gift2"), 1200);
        }
      }
    }
  });

  grid.appendChild(cell);
});

/* =====================
   🎮 LEVEL 3: AUDIO UNLOCK
===================== */
function unlockAudio() {
  const code = document.getElementById("audioCode").value.toLowerCase();
  if (code === "xyz") {
    showScreen("gift3");
  } else {
    document.getElementById("audioStatus").innerText = "Try Again";
  }
}
