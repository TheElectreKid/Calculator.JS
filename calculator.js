// Globals
let displayvalue = document.getElementById("calcdisplay");
let tempA;
let tempB;
let result;
let operatortype;


// Event Listeners
const numkeys = document.querySelectorAll('.numkey');
numkeys.forEach(key => {
    key.addEventListener('click', () => typeDigit(key.getAttribute('data-digit')))
})

document.getElementById('addkey').addEventListener('click', () => setToAdd())
document.getElementById('subtractkey').addEventListener('click', () => setToSub())
document.getElementById('multiplykey').addEventListener('click', () => setToMul())
document.getElementById('dividekey').addEventListener('click', () => setToDiv())
document.getElementById('decimalkey').addEventListener('click', () => decimal())


// Display Functions
function typeDigit(digit) {
    displayvalue.value += digit;
}

function clearDisplay() {
    displayvalue.value = "";
}

function decimal() {
    if (!displayvalue.value.includes('.')) {
        displayvalue.value += '.';
    }
}

function displayResult() {
    tempB = parseFloat(displayvalue.value);
    switch (operatortype) {
        case 1: addition(tempA, tempB); break;
        case 2: subtraction(tempA, tempB); break;
        case 3: multiplication(tempA, tempB); break;
        case 4: division(tempA, tempB); break;
    }
    displayvalue.value = result;
}


// Operator Settings
function setToAdd() {
    tempA = parseFloat(displayvalue.value);
    operatortype = 1;
    clearDisplay();
}

function setToSub() {
    tempA = parseFloat(displayvalue.value);
    operatortype = 2;
    clearDisplay();
}

function setToMul() {
    tempA = parseFloat(displayvalue.value);
    operatortype = 3;
    clearDisplay();
}

function setToDiv() {
    tempA = parseFloat(displayvalue.value);
    operatortype = 4;
    clearDisplay();
}


// Math Functions
function addition(tempA, tempB) {
    return result = tempA + tempB;
}

function subtraction(tempA, tempB) {
    return result = tempA - tempB;
}

function multiplication(tempA, tempB) {
    return result = tempA * tempB;
}

function division(tempA, tempB) {
    if (tempB === 0) { result = "Error"; return; }
    return result = tempA / tempB;
}