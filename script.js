    "use strict";

    // ========================================
    // 1. Application State
    // ========================================

    // Calculator ki current condition store kar rahe hain
    let currentValue = "0";
    let previousValue = null;
    let selectedOperator = null;
    let shouldResetDisplay = false;


    // ========================================
    // 2. DOM Element Selection
    // ========================================

    const currentDisplay = document.getElementById("current-value");

    const previousDisplay = document.getElementById("previous-value");

    const buttonContainer = document.querySelector(".buttons");


    // ========================================
    // 3. Update Display
    // ========================================

    function updateDisplay() {

        // Current input ko screen par dikha rahe hain
        currentDisplay.textContent = currentValue;

        // Previous operand aur operator dikha rahe hain
        if (selectedOperator !== null) {

            previousDisplay.textContent =
                `${previousValue} ${selectedOperator}`;

        } else {

            previousDisplay.textContent = "";

        }

    }


    // ========================================
    // 4. Append Number
    // ========================================

    function appendNumber(number) {

        // New input ke liye display reset kar rahe hain
        if (shouldResetDisplay || currentValue === "Error") {

            currentValue = "0";
            shouldResetDisplay = false;

        }

        // Multiple decimal points prevent kar rahe hain
        if (number === "." && currentValue.includes(".")) {

            return;

        }

        // Input length ko limit kar rahe hain
        if (currentValue.length >= 15) {

            return;

        }

        // Starting zero ko replace kar rahe hain
        if (currentValue === "0" && number !== ".") {

            currentValue = number;

        } else {

            currentValue += number;

        }

        updateDisplay();

    }


    // ========================================
    // 5. Select Operator
    // ========================================

    function selectOperator(operator) {

        // Error state mein operation prevent kar rahe hain
        if (currentValue === "Error") {

            return;

        }

        // Agar previous operation pending hai to calculate karo
        if (selectedOperator !== null && !shouldResetDisplay) {

            calculateResult();

        }

        // Calculation fail hone par function terminate karo
        if (currentValue === "Error") {

            return;

        }

        // Current value ko Number mein convert karke store karo
        previousValue = Number(currentValue);

        // Selected operator store karo
        selectedOperator = operator;

        // Next digit par new input start hoga
        shouldResetDisplay = true;

        updateDisplay();

    }


    // ========================================
    // 6. Mathematical Calculation
    // ========================================

    function calculate(first, second, operator) {

        // Operator ke according calculation perform karo
        switch (operator) {

            case "+":
                return first + second;

            case "-":
                return first - second;

            case "*":
                return first * second;

            case "/":

                // Division by zero handle kar rahe hain
                if (second === 0) {

                    return NaN;

                }

                return first / second;

            default:
                return NaN;

        }

    }


    // ========================================
    // 7. Calculate Result
    // ========================================

    function calculateResult() {

        // Incomplete calculation prevent kar rahe hain
        if (
            selectedOperator === null ||
            previousValue === null ||
            shouldResetDisplay
        ) {

            return;

        }

        // Current input ko Number mein convert karo
        const secondValue = Number(currentValue);

        // Calculation function ko arguments pass karo
        const result = calculate(
            previousValue,
            secondValue,
            selectedOperator
        );

        // Invalid result handle karo
        if (!Number.isFinite(result)) {

            currentValue = "Error";

        } else {

            // Result ko readable format mein convert karo
            currentValue = String(
                Number(result.toPrecision(12))
            );

        }

        // Previous calculation state reset karo
        previousValue = null;
        selectedOperator = null;
        shouldResetDisplay = true;

        updateDisplay();

    }


    // ========================================
    // 8. Clear Calculator
    // ========================================

    function clearCalculator() {

        // Sabhi state variables reset kar rahe hain
        currentValue = "0";
        previousValue = null;
        selectedOperator = null;
        shouldResetDisplay = false;

        updateDisplay();

    }


    // ========================================
    // 9. Delete Last Digit
    // ========================================

    function deleteNumber() {

        // Pending input ya error ko modify nahi karna
        if (shouldResetDisplay || currentValue === "Error") {

            return;

        }

        // Last character remove kar rahe hain
        currentValue = currentValue.slice(0, -1);

        // Empty ya incomplete negative value handle karo
        if (currentValue === "" || currentValue === "-") {

            currentValue = "0";

        }

        updateDisplay();

    }


    // ========================================
    // 10. Percentage Calculation
    // ========================================

    function calculatePercentage() {

        if (currentValue === "Error") {

            return;

        }

        // Current value ko 100 se divide kar rahe hain
        const result = Number(currentValue) / 100;

        currentValue = String(
            Number(result.toPrecision(12))
        );

        shouldResetDisplay = false;

        updateDisplay();

    }


    // ========================================
    // 11. Toggle Positive / Negative
    // ========================================

    function toggleSign() {

        if (currentValue === "Error") {

            return;

        }

        // Current number ka sign reverse kar rahe hain
        currentValue = String(-Number(currentValue));

        shouldResetDisplay = false;

        updateDisplay();

    }


    // ========================================
    // 12. Handle Special Actions
    // ========================================

    function handleAction(action) {

        switch (action) {

            case "clear":
                clearCalculator();
                break;

            case "delete":
                deleteNumber();
                break;

            case "percentage":
                calculatePercentage();
                break;

            case "toggle-sign":
                toggleSign();
                break;

            case "calculate":
                calculateResult();
                break;

        }

    }


    // ========================================
    // 13. Button Event Delegation
    // ========================================

    buttonContainer.addEventListener("click", (event) => {

        // Click hua actual button find kar rahe hain
        const button = event.target.closest("button");

        // Agar button click nahi hua to return karo
        if (!button) {

            return;

        }

        // Numerical input handle karo
        if (button.dataset.number !== undefined) {

            appendNumber(button.dataset.number);

        }

        // Mathematical operator handle karo
        else if (button.dataset.operator !== undefined) {

            selectOperator(button.dataset.operator);

        }

        // Special action handle karo
        else if (button.dataset.action !== undefined) {

            handleAction(button.dataset.action);

        }

    });


    // ========================================
    // 14. Keyboard Event Handling
    // ========================================

    document.addEventListener("keydown", (event) => {

        const key = event.key;

        // Browser shortcuts ko interfere nahi karna
        if (event.ctrlKey || event.metaKey || event.altKey) {

            return;

        }

        // Keyboard se number input receive karo
        if ("0123456789".includes(key) || key === ".") {

            event.preventDefault();

            appendNumber(key);

        }

        // Mathematical operators handle karo
        else if (["+", "-", "*", "/"].includes(key)) {

            event.preventDefault();

            selectOperator(key);

        }

        // Enter ya equal key par calculation karo
        else if (key === "Enter" || key === "=") {

            event.preventDefault();

            calculateResult();

        }

        // Backspace se last digit remove karo
        else if (key === "Backspace") {

            event.preventDefault();

            deleteNumber();

        }

        // Escape ya Delete se calculator clear karo
        else if (key === "Escape" || key === "Delete") {

            event.preventDefault();

            clearCalculator();

        }

        // Percentage key handle karo
        else if (key === "%") {

            event.preventDefault();

            calculatePercentage();

        }

    });


    // ========================================
    // 15. Application Initialization
    // ========================================

    // Page load hone par initial display update karo
    updateDisplay();