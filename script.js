const questions = [
  {
    question: "What makes a moment unforgettable?",
    answers: ["The laughter", "The little surprises", "The people around us", "All of these"],
    correct: 3
  },
  {
    question: "What should today's birthday cake have?",
    answers: ["Extra frosting", "A big wish", "All the sprinkles", "Everything delicious"],
    correct: 3
  },
  {
    question: "How much is Kannu loved today?",
    answers: ["A little", "A lot", "More than yesterday", "To the moon and back"],
    correct: 3
  }
];

let currentQuestion = 0;
let score = 0;
let answerLocked = false;

const questionWrap = document.getElementById("questionWrap");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const modal = document.getElementById("surpriseModal");
const confettiCanvas = document.getElementById("confetti");
const ctx = confettiCanvas.getContext("2d");

function renderQuestion() {
  answerLocked = false;
  const item = questions[currentQuestion];
  progressText.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  progressFill.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;

  questionWrap.innerHTML = `
    <h3>${item.question}</h3>
    <div class="answers">
      ${item.answers.map((answer, index) =>
        `<button class="answer" type="button" data-index="${index}">${answer}</button>`
      ).join("")}
    </div>
  `;

  questionWrap.querySelectorAll(".answer").forEach((button) => {
    button.addEventListener("click", () => selectAnswer(button));
  });
}

function selectAnswer(button) {
  if (answerLocked) return;
  answerLocked = true;

  const selected = Number(button.dataset.index);
  const correct = questions[currentQuestion].correct;
  const buttons = questionWrap.querySelectorAll(".answer");

  buttons.forEach((item) => item.disabled = true);

  if (selected === correct) {
    button.classList.add("correct");
    score++;
  } else {
    button.classList.add("wrong");
    buttons[correct].classList.add("correct");
  }

  setTimeout(() => {
    currentQuestion++;
    if (currentQuestion < questions.length) {
      renderQuestion();
    } else {
      showFinalQuestion();
    }
  }, 850);
}

function showFinalQuestion() {
  progressText.textContent = "Challenge complete";
  progressFill.style.width = "100%";
  questionWrap.innerHTML = `
    <h3>You got ${score} of ${questions.length} - and 100% of the birthday magic!</h3>
    <div class="answers">
      <button class="answer" id="letterButton" type="button">Read your birthday letter →</button>
    </div>
  `;
  document.getElementById("letterButton").addEventListener("click", () => {
    document.getElementById("letter").scrollIntoView({ behavior: "smooth" });
  });
}

document.getElementById("startButton").addEventListener("click", () => {
  document.getElementById("quiz").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("revealButton").addEventListener("click", () => {
  modal.hidden = false;
  launchConfetti();
});

document.getElementById("modalClose").addEventListener("click", () => {
  modal.hidden = true;
});

document.querySelector(".modal-backdrop").addEventListener("click", () => {
  modal.hidden = true;
});

document.getElementById("celebrateButton").addEventListener("click", launchConfetti);

document.getElementById("musicToggle").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const on = button.getAttribute("aria-pressed") !== "true";
  button.setAttribute("aria-pressed", String(on));
  document.getElementById("musicLabel").textContent = on ? "Music on" : "Music off";
});

function launchConfetti() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
  const colors = ["#ec91a8", "#c9b8dc", "#f0b36b", "#bc4b67", "#fff"];
  const pieces = Array.from({ length: 150 }, () => ({
    x: Math.random() * confettiCanvas.width,
    y: -20 - Math.random() * confettiCanvas.height * .35,
    w: 6 + Math.random() * 8,
    h: 3 + Math.random() * 5,
    vx: -2 + Math.random() * 4,
    vy: 2 + Math.random() * 4,
    rotation: Math.random() * Math.PI,
    vr: -.12 + Math.random() * .24,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    pieces.forEach((piece) => {
      piece.x += piece.vx;
      piece.y += piece.vy;
      piece.vy += .015;
      piece.rotation += piece.vr;
      ctx.save();
      ctx.translate(piece.x, piece.y);
      ctx.rotate(piece.rotation);
      ctx.fillStyle = piece.color;
      ctx.fillRect(-piece.w / 2, -piece.h / 2, piece.w, piece.h);
      ctx.restore();
    });
    frame++;
    if (frame < 260) requestAnimationFrame(animate);
    else ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  }
  animate();
}

renderQuestion();
