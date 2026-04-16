//Display ===
const display = document.getElementById("calcdisplay");


//Calculator ===
const calculator = {
    
    inputBuffer: "",
    prevNum: null,
    mathOperator: null,


    //Methods
    typeDigit(digit) {
        this.inputBuffer += digit;
    },
    typeDecimal() {
        if (!this.inputBuffer.includes('.')) {
            this.inputBuffer += '.';
            this.renderDisplay();
        }
    },
    clearBuffer() {
        this.inputBuffer = "";
        //It should blink instead of clearing
    },
    renderDisplay() {
        display.value = this.inputBuffer;
    },
    blinkDisplay() {
        display.classList.add('blink');
        display.addEventListener('animationend', () => {display.classList.remove('blink')}, {once: true});
        
    },
    setOperator(operator) {
        //Check pending for chaining
        if (this.prevNum !== null && this.inputBuffer !== "") {
            this.calculate();
        }
        //Move value from inputBuffer to prevNum
        this.prevNum = Number(this.inputBuffer);
        //Clear Display
        this.clearBuffer();
        //Set Operator
        this.mathOperator = operator;
        //Blink Display to indicate operator selection
        this.blinkDisplay();
    },
    calculate() {
        //Evaluate prevNum and inputBuffer values
        this.inputBuffer  = operations[this.mathOperator](this.prevNum, Number(this.inputBuffer));
        this.blinkDisplay();
        this.renderDisplay();
    },
    allClear() {
        this.inputBuffer = "";
        this.prevNum = null;
        this.mathOperator = null;
        this.blinkDisplay();
        this.renderDisplay();
    }

};

const operations = {
    "add": (a, b) => a + b,
    "subtract": (a, b) => a - b,
    "multiply": (a, b) => a * b,
    "divide": (a, b) => b === 0 ? "Error" : a / b

};



///Event Listeners ===

//Number Buttons ==
const numkeys = document.querySelectorAll('.numkey');
numkeys.forEach(digitBtn => {
    digitBtn.addEventListener('click', () => {
        calculator.typeDigit(digitBtn.getAttribute('data-digit')); 
        calculator.renderDisplay(); 
    })
});         

//Operator Buttons ==
const operatorkey = document.querySelectorAll('.operatorkey');
operatorkey.forEach(operatorBtn => {
    operatorBtn.addEventListener('click', () => {
        calculator.setOperator(operatorBtn.getAttribute('data-operator'));
    })
});

//All Clear Button ==
document.getElementById('allclear').addEventListener('click', () => calculator.allClear());

//Evaluate Button ==
document.getElementById('equalskey').addEventListener('click', () => calculator.calculate());