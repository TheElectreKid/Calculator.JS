//Globals
let displayvalue = document.getElementById("calcdisplay");
let tempA;
let tempB;
let result;
let operatortype;

//Functions//
function typeDigit(digit) {
    displayvalue.value += digit;
}

function decimal() {
    // Only add a decimal if it’s not already in the display
    if (!displayvalue.value.includes('.')) {
        displayvalue.value += '.';
    }
}

function clearDisplay() {
    displayvalue.value = "";
}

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

function displayResult() {
    tempB = parseFloat(displayvalue.value);
    switch (operatortype) {
        case 1:
            addition(tempA, tempB);
            break;
        case 2:
            subtraction(tempA, tempB);
            break;
        case 3:
            multiplication(tempA, tempB);
            break;
        case 4:
            division(tempA, tempB);
            break;
    }
    displayvalue.value = result;
}

//Primary Operation Functions//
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
    return result = tempA / tempB;
}

