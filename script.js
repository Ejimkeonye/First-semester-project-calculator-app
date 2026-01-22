const screen = document.getElementById("screen");

// Append numbers/operators
function append(value) {
  if (screen.value === "0") {
    screen.value = value;
  } else {
    screen.value += value;
  }
}

// Clear screen
function clearScreen() {
  screen.value = "0";
}

// Backspace 
function backspace() {
  screen.value = screen.value.slice(0, -1);
  if (screen.value === "") screen.value = "0";
}

// Calculation logic
function calculate() {
  try {
    // eval handles +, -, *, /, %, and ** 
    screen.value = eval(screen.value);
  } catch (e) {
    screen.value = "Error";
    setTimeout(clearScreen, 1500);
  }
}

// Keyboard Support 
document.addEventListener("keydown", (event) => {
  const key = event.key;
  if (/[0-9]/.test(key)) append(key);
  if (["+", "-", "*", "/", "%"].includes(key)) append(key);
  if (key === "Enter" || key === "=") calculate();
  if (key === "Backspace") backspace();
  if (key === "Escape") clearScreen();
});
