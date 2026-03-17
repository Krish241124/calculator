const display = document.getElementById("display");

let previousValue = "";
let operator = "";
let waitingForNew = false;

function clearDisplay() {
  previousValue = "";
  operator = "";
  waitingForNew = false;
  display.value = "0";
}

function append(value) {
  if (waitingForNew) {
    display.value = value;
    waitingForNew = false;
    return;
  }

  if (display.value === "0") {
    display.value = value;
  } else {
    display.value += value;
  }
}

function setOperator(op) {
  if (operator && previousValue !== "") {
    calculate();
  }

  previousValue = display.value;
  operator = op;
  waitingForNew = true;
}

function calculate() {
  if (!operator || previousValue === "") {
    return;
  }

  const first = parseFloat(previousValue);
  const second = parseFloat(display.value);
  let result = 0;

  if (operator === "+") result = first + second;
  if (operator === "-") result = first - second;
  if (operator === "*") result = first * second;

  display.value = String(result);
  operator = "";
  previousValue = "";
  waitingForNew = true;
}

clearDisplay();
