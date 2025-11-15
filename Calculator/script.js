const display = document.getElementById("display");
const historyBox = document.getElementById("history");
const themeToggle = document.getElementById("theme-toggle");
const sciToggle = document.getElementById("sci-toggle");
const buttons = document.querySelectorAll(".btn");
const sciButtons = document.querySelector(".sci-buttons");

let currentInput = "";
let history = [];
let justCalculated = false;

// Load theme
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

function updateDisplay() {
  display.textContent = currentInput || "0";
}

function updateHistory(entry) {
  history.push(entry);
  // Keep all history but show scrollable view
  historyBox.innerHTML = history.map(h => `<div>${h}</div>`).join("");
  historyBox.scrollTop = historyBox.scrollHeight; // Always scroll to newest
}

function calculate() {
  try {
    const result = eval(currentInput);
    updateHistory(`${currentInput} = ${result}`);
    currentInput = result.toString();
    justCalculated = true;
  } catch {
    currentInput = "Error";
  }
  updateDisplay();
}

function handleInput(key) {
  if (key === "C") {
    currentInput = "";
  } else if (key === "Backspace") {
    currentInput = currentInput.slice(0, -1);
  } else if (key === "=" || key === "Enter") {
    calculate();
    return;
  } else {
    if (justCalculated) {
      // Clear after showing result
      currentInput = "";
      justCalculated = false;
    }
    currentInput += key;
  }
  updateDisplay();
}

function handleScientific(func) {
  let result;
  try {
    const val = parseFloat(currentInput || "0");
    switch (func) {
      case "sin": result = Math.sin(val); break;
      case "cos": result = Math.cos(val); break;
      case "tan": result = Math.tan(val); break;
      case "log": result = Math.log10(val); break;
      case "sqrt": result = Math.sqrt(val); break;
      case "pi": currentInput += Math.PI.toString(); updateDisplay(); return;
      case "e": currentInput += Math.E.toString(); updateDisplay(); return;
      case "pow": currentInput += "**"; updateDisplay(); return;
    }
    updateHistory(`${func}(${val}) = ${result}`);
    currentInput = result.toString();
    justCalculated = true;
    updateDisplay();
  } catch {
    currentInput = "Error";
    updateDisplay();
  }
}

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.key;
    const func = btn.dataset.func;
    if (key) handleInput(key);
    if (func) handleScientific(func);
    animatePress(btn);
  });
});

document.addEventListener("keydown", e => {
  const key = e.key;
  const validKeys = "0123456789+-*/.=BackspaceEnterEscape";
  if (validKeys.includes(key)) {
    handleInput(key === "Escape" ? "C" : key === "Enter" ? "=" : key);
  }
});

function animatePress(btn) {
  btn.classList.add("pressed");
  setTimeout(() => btn.classList.remove("pressed"), 150);
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
});

sciToggle.addEventListener("click", () => {
  sciButtons.classList.toggle("hidden");
  sciToggle.textContent = sciButtons.classList.contains("hidden") ? "Sci-Calculator" : "Basic";
});
