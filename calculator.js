// -----------------------------
// Math Calculator Program
// -----------------------------

// 1. Absolute Value Function
function absoluteValue(num) {
    return Math.abs(num);
}

// 2. Power Function
function power(base, exponent) {
    return Math.pow(base, exponent);
}

// 3. Square Root Function
function squareRoot(num) {
    return Math.sqrt(num);
}

// 4. Maximum Value Function
function findMax(numbers) {
    return Math.max(...numbers);
}

// 5. Minimum Value Function
function findMin(numbers) {
    return Math.min(...numbers);
}

// 6. Random Number Generator Function
function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 7. Custom Rounding Function
function customRound(num, decimals) {
    return Number(num.toFixed(decimals));
}

// -----------------------------
// Combined Calculator Function
// -----------------------------

function calculator(operation, ...args) {

    switch(operation) {

        case "abs":
            return absoluteValue(args[0]);

        case "pow":
            return power(args[0], args[1]);

        case "sqrt":
            return squareRoot(args[0]);

        case "max":
            return findMax(args[0]);

        case "min":
            return findMin(args[0]);

        case "random":
            return randomNumber(args[0], args[1]);

        case "round":
            return customRound(args[0], args[1]);

        default:
            return "Invalid operation";
    }
}

// -----------------------------
// Test Cases
// -----------------------------

// Absolute Value
console.log("Absolute Value:", calculator("abs", -45.67));
// Expected Output: 45.67


// Power Calculation
console.log("Power:", calculator("pow", 5, 3));
// Expected Output: 125


// Square Root
console.log("Square Root:", calculator("sqrt", 144));
// Expected Output: 12


// Maximum Value
console.log(
    "Maximum Value:",
    calculator("max", [3, 78, -12, 0.5, 27])
);
// Expected Output: 78


// Minimum Value
console.log(
    "Minimum Value:",
    calculator("min", [3, 78, -12, 0.5, 27])
);
// Expected Output: -12


// Random Number between 1 and 50
console.log(
    "Random Number:",
    calculator("random", 1, 50)
);
// Expected Output: Any number between 1 and 50


// Custom Rounding
console.log(
    "Rounded Number:",
    calculator("round", 23.67891, 2)
);
// Expected Output: 23.68
