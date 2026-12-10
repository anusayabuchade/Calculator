
function calculateResult(a, b, op) {
    switch (op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': return b === 0 ? null : a / b;
        default: return null;
    }
}

// Browser functionality
if (typeof document !== 'undefined') {
    let currentInput = '0';
    let previousInput = '';
    let operator = '';
    let resetDisplay = false;

    const display = document.getElementById('display');

    function updateDisplay() {
        display.value = currentInput;
    }

    function appendNumber(number) {
        if (currentInput === 'Error' || resetDisplay) {
            currentInput = number;
            resetDisplay = false;
        } else {
            currentInput = currentInput === '0'
                ? number
                : currentInput + number;
        }

        updateDisplay();
    }

    function appendOperator(op) {
        if (currentInput === 'Error') return;

        previousInput = currentInput;
        operator = op;
        resetDisplay = true;
    }

    function appendDecimal() {
        if (currentInput === 'Error' || resetDisplay) {
            currentInput = '0.';
            resetDisplay = false;
        } else if (!currentInput.includes('.')) {
            currentInput += '.';
        }

        updateDisplay();
    }

    function calculate() {
        if (!operator || resetDisplay) return;

        const result = calculateResult(
            Number(previousInput),
            Number(currentInput),
            operator
        );

        currentInput = result === null || !Number.isFinite(result)
            ? 'Error'
            : String(Number(result.toFixed(10)));

        operator = '';
        previousInput = '';
        resetDisplay = true;

        updateDisplay();
    }

    function clearDisplay() {
        currentInput = '0';
        previousInput = '';
        operator = '';
        resetDisplay = false;
        updateDisplay();
    }

    function deleteLast() {
        if (currentInput === 'Error' || resetDisplay) {
            currentInput = '0';
            resetDisplay = false;
        } else {
            currentInput = currentInput.length > 1
                ? currentInput.slice(0, -1)
                : '0';
        }

        updateDisplay();
    }

    Object.assign(window, {
        appendNumber,
        appendOperator,
        appendDecimal,
        calculate,
        clearDisplay,
        deleteLast
    });
}

// Export function for testing
if (typeof module !== 'undefined') {
    module.exports = { calculateResult };
}
