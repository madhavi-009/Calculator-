const screen = document.getElementById("screen");
const keys = document.querySelectorAll("button");

let current = "";
let previous = "";
let operator = "";

keys.forEach(btn => {
    btn.addEventListener("click", () => {
        const value = btn.dataset.val;
        const op = btn.dataset.op;

        if (value) addNumber(value);
        if (op) chooseOperator(op);
    });
});

document.getElementById("clear").onclick = resetAll;
document.getElementById("equals").onclick = calculate;

function addNumber(num) {
    if (screen.innerText === "0") {
        current = num;
    } else {
        current += num;
    }
    screen.innerText = current;
}

function chooseOperator(op) {
    if (current === "") return;
    previous = current;
    operator = op;
    current = "";
}

function calculate() {
    let result;
    const a = Number(previous);
    const b = Number(current);

    if (!operator || current === "") return;

    switch (operator) {
        case "+":
            result = a + b;
            break;
        case "−":
            result = a - b;
            break;
        case "×":
            result = a * b;
            break;
        case "÷":
            result = b === 0 ? "Error" : a / b;
            break;
    }

    screen.innerText = result;
    current = result.toString();
    operator = "";
}

function resetAll() {
    current = "";
    previous = "";
    operator = "";
    screen.innerText = "0";
}