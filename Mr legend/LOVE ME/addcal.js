const screen = document.getElementById("screen");
const previous = document.getElementById("previous");
const historyList = document.getElementById("history");

let expression = "";
let justCalculated = false;

// Display calculator input
function updateScreen() {
    screen.value = expression || "0";
}

// Add values to calculator
function appendValue(value) {
    if (justCalculated) {
        if (/^[0-9.]$/.test(value) || value === "pi" || value === "e" ||
            value.endsWith("(")) {
            expression = "";
        }
        justCalculated = false;
    }

    expression += value;
    updateScreen();
}

// Clear everything
function clearScreen() {
    expression = "";
    previous.textContent = "";
    justCalculated = false;
    updateScreen();
}

// Delete the last entry
function deleteLast() {
    if (justCalculated) {
        clearScreen();
        return;
    }

    expression = expression.slice(0, -1);
    updateScreen();
}

// Mathematical parser (does not use eval)
function calculate(input) {
    const tokens = input.match(
        /\s*(?:\d+(?:\.\d*)?|\.\d+|[a-zA-Z]+|[+\-*/^()%!])\s*/g
    );

    if (!tokens || tokens.join("").replace(/\s/g, "") !== input.replace(/\s/g, "")) {
        throw new Error("Invalid expression");
    }

    const t = tokens.map(x => x.trim());
    let position = 0;

    function peek() {
        return t[position];
    }

    function consume() {
        return t[position++];
    }

    function factorial(n) {
        if (!Number.isInteger(n) || n < 0 || n > 170) {
            throw new Error("Invalid factorial");
        }

        let result = 1;

        for (let i = 2; i <= n; i++) {
            result *= i;
        }

        return result;
    }

    function primary() {
        const token = consume();

        if (token === undefined) {
            throw new Error("Incomplete expression");
        }

        let value;

        if (token === "(") {
            value = expressionParser();

            if (consume() !== ")") {
                throw new Error("Missing closing bracket");
            }
        }

        else if (/^\d*\.?\d+$/.test(token)) {
            value = Number(token);
        }

        else if (token === "pi") {
            value = Math.PI;
        }

        else if (token === "e") {
            value = Math.E;
        }

        else if (["sin", "cos", "tan", "sqrt",
                 "log", "ln", "abs"].includes(token)) {

            if (consume() !== "(") {
                throw new Error("Function needs parentheses");
            }

            const argument = expressionParser();

            if (consume() !== ")") {
                throw new Error("Missing closing bracket");
            }

            switch (token) {
                case "sin":
                    value = Math.sin(argument * Math.PI / 180);
                    break;

                case "cos":
                    value = Math.cos(argument * Math.PI / 180);
                    break;

                case "tan":
                    value = Math.tan(argument * Math.PI / 180);
                    break;

                case "sqrt":
                    value = Math.sqrt(argument);
                    break;

                case "log":
                    value = Math.log10(argument);
                    break;

                case "ln":
                    value = Math.log(argument);
                    break;

                case "abs":
                    value = Math.abs(argument);
                    break;
            }
        }

        else {
            throw new Error("Invalid value");
        }

        if (!Number.isFinite(value)) {
            throw new Error("Math error");
        }

        return value;
    }

    function postfix() {
        let value = primary();

        while (peek() === "!" || peek() === "%") {
            const operator = consume();

            if (operator === "!") {
                value = factorial(value);
            } else {
                value /= 100;
            }
        }

        return value;
    }

    function power() {
        const left = postfix();

        if (peek() === "^") {
            consume();
            return Math.pow(left, unary());
        }

        return left;
    }

    function unary() {
        if (peek() === "+") {
            consume();
            return unary();
        }

        if (peek() === "-") {
            consume();
            return -unary();
        }

        return power();
    }

    function term() {
        let value = unary();

        while (peek() === "*" || peek() === "/") {
            const operator = consume();
            const right = unary();

            value = operator === "*"
                ? value * right
                : value / right;
        }

        return value;
    }

    function expressionParser() {
        let value = term();

        while (peek() === "+" || peek() === "-") {
            const operator = consume();
            const right = term();

            value = operator === "+"
                ? value + right
                : value - right;
        }

        return value;
    }

    const result = expressionParser();

    if (position !== t.length) {
        throw new Error("Invalid expression");
    }

    if (!Number.isFinite(result)) {
        throw new Error("Math error");
    }

    return result;
}

// Calculate answer
function calculateAnswer() {
    if (!expression) return;

    try {
        const answer = calculate(expression);

        const formatted = Number(answer.toPrecision(12));

        previous.textContent = expression + " =";

        const item = document.createElement("li");
        item.textContent = expression + " = " + formatted;

        historyList.prepend(item);

        screen.value = formatted;
        expression = String(formatted);
        justCalculated = true;

    } catch (error) {
        screen.value = "Error";
        expression = "";
        justCalculated = true;
    }
}

// Button controls
document.querySelectorAll("[data-value]").forEach(button => {
    button.addEventListener("click", () => {
        appendValue(button.dataset.value);
    });
});

document.getElementById("clear")
    .addEventListener("click", clearScreen);

document.getElementById("delete")
    .addEventListener("click", deleteLast);

document.getElementById("equal")
    .addEventListener("click", calculateAnswer);

// Keyboard support
document.addEventListener("keydown", event => {
    const key = event.key;

    if (/^[0-9.]$/.test(key) ||
        ["+", "-", "*", "/", "^", "(", ")", "%", "!"].includes(key)) {
        appendValue(key);
    }

    else if (key === "Enter" || key === "=") {
        calculateAnswer();
    }

    else if (key === "Backspace") {
        deleteLast();
    }

    else if (key === "Escape") {
        clearScreen();
    }
});

updateScreen();








































































































































































































































































































































