const quizBox = document.getElementById("quiz-box");
const submitBtn = document.getElementById("submit-btn");
const resultBox = document.getElementById("result-box");

let currentQuestion = 0;
let score = 0;

/* QUESTIONS */
const quizData = [
  { type: "single", question: "Which planet is the Red Planet?", options: ["Earth","Mars","Jupiter","Venus"], answer: "Mars" },
  { type: "multi", question: "Select programming languages:", options: ["Python","HTML","Java","C++"], answer: ["Python","Java","C++"] },
  { type: "text", question: "Capital of France?", answer: "Paris" },
  { type: "single", question: "Founder of Microsoft?", options: ["Steve Jobs","Bill Gates","Elon Musk","Larry Page"], answer: "Bill Gates" }
];

/* LOAD QUESTION */
function loadQuestion() {
  quizBox.innerHTML = "";
  resultBox.textContent = "";

  const q = quizData[currentQuestion];
  const wrapper = document.createElement("div");
  wrapper.className = "question fade-in";
  wrapper.innerHTML = `<p>Q${currentQuestion+1}. ${q.question}</p>`;

  if (q.type !== "text") {
    q.options.forEach(opt => {
      wrapper.innerHTML += `
      <label class="kbc-option">
        <input type="${q.type==='single'?'radio':'checkbox'}" name="answer" value="${opt}">
        ${opt}
      </label>`;
    });
  } else {
    wrapper.innerHTML += `<input type="text" name="answer" placeholder="Type answer...">`;
  }

  quizBox.appendChild(wrapper);
}

/* CHECK ANSWER */
function checkAnswer() {
  const q = quizData[currentQuestion];

  if (q.type === "single") {
    const selected = document.querySelector("input[name=answer]:checked");
    if (!selected) return shake();
    if (selected.value === q.answer) score++;

  } else if (q.type === "multi") {
    const selected = [...document.querySelectorAll("input[name=answer]:checked")].map(e=>e.value);
    if (!selected.length) return shake();
    if (JSON.stringify(selected.sort()) === JSON.stringify(q.answer.sort())) score++;

  } else {
    const input = document.querySelector("input[name=answer]");
    if (!input.value.trim()) return shake();
    if (input.value.trim().toLowerCase() === q.answer.toLowerCase()) score++;
  }

  currentQuestion++;
  currentQuestion < quizData.length ? loadQuestion() : showResult();
}

/* WRONG ANSWER ANIMATION */
function shake(){
  quizBox.classList.add("shake");
  setTimeout(()=> quizBox.classList.remove("shake"),350);
}

function showResult(){
  quizBox.innerHTML = "";
  submitBtn.style.display="none";
  resultBox.innerHTML = `🏆 You Won ₹${score * 10000}`;
  resultBox.classList.add("pulse");

  if(score === quizData.length) celebrate();
}

/* CONFETTI */
function celebrate(){
  const end = Date.now() + 2000;
  (function frame(){
    confetti({ particleCount:6, spread:75 });
    if(Date.now() < end) requestAnimationFrame(frame);
  })();
}

submitBtn.addEventListener("click", checkAnswer);
loadQuestion();
