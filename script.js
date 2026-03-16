// Quiz questions array
const quiz = [
  {
    question: "What is 2 + 2?",
    options: ["3", "4", "5", "6"],
    answer: "4"
  },
  {
    question: "What is the capital of India?",
    options: ["Delhi", "Mumbai", "Kolkata", "Chennai"],
    answer: "Delhi"
  },
  {
    question: "Which language runs in the browser?",
    options: ["Python", "C++", "JavaScript", "Java"],
    answer: "JavaScript"
  }
];

// DOM elements
const questionEl = document.getElementById("question");
const optionBtns = [
  document.getElementById("option0"),
  document.getElementById("option1"),
  document.getElementById("option2"),
  document.getElementById("option3")
];
const nextBtn = document.getElementById("next-btn");
const scoreEl = document.getElementById("score");

let currentQuestion = 0;
let score = 0;

// Function to load a question
function loadQuestion() {
  const q = quiz[currentQuestion];
  questionEl.innerText = q.question;
  for (let i = 0; i < optionBtns.length; i++) {
    optionBtns[i].innerText = q.options[i];
    optionBtns[i].style.backgroundColor = "#eee"; // reset color
    optionBtns[i].disabled = false; // enable buttons
  }
  scoreEl.innerText = "";
}

// Function to check answer
function checkAnswer(selected) {
  const q = quiz[currentQuestion];
  if (selected.innerText === q.answer) {
    score++;
    selected.style.backgroundColor = "#4CAF50"; // green for correct
  } else {
    selected.style.backgroundColor = "#f44336"; // red for wrong
  }
  // Disable all buttons after selection
  optionBtns.forEach(btn => btn.disabled = true);
}

// Next button click
nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < quiz.length) {
    loadQuestion();
  } else {
    questionEl.innerText = "Quiz Completed!";
    scoreEl.innerText = `Your Score: ${score} / ${quiz.length}`;
    optionBtns.forEach(btn => btn.style.display = "none");
    nextBtn.style.display = "none";
  }
});

// Add click event to options
optionBtns.forEach(btn => {
  btn.addEventListener("click", () => checkAnswer(btn));
});

// Load first question
loadQuestion();