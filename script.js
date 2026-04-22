let currentInput = '0';
let previousInput = '';
let operator = null;
const displayElement = document.getElementById('display');

// Sound effects (optional, but adds a nice touch for kids)
const popSound = new Audio('data:audio/wav;base64,UklGRlIAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YTEAAAAAEB8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHw=='); // Simple silent placeholder, you can add real sound URLs

function updateDisplay() {
    // Format the number to avoid long decimals
    if(currentInput.length > 10) {
        displayElement.innerText = currentInput.substring(0, 10);
    } else {
        displayElement.innerText = currentInput;
    }
    
    // Trigger animation
    displayElement.classList.remove('pop');
    void displayElement.offsetWidth; // trigger reflow
    displayElement.classList.add('pop');
}

function appendNumber(number) {
    if (currentInput === '0' && number !== '.') {
        currentInput = number;
    } else if (number === '.' && currentInput.includes('.')) {
        return; // prevent multiple decimals
    } else {
        currentInput += number;
    }
    updateDisplay();
}

function appendOperator(op) {
    if (currentInput === '' && op === '-') {
        currentInput = '-';
        updateDisplay();
        return;
    }
    if (currentInput === '' || currentInput === '-') return;
    
    if (previousInput !== '') {
        calculate(false);
    }
    
    operator = op;
    previousInput = currentInput;
    currentInput = '';
}

function deleteLast() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

function clearDisplay() {
    currentInput = '0';
    previousInput = '';
    operator = null;
    updateDisplay();
}

function calculate(showConfetti = true) {
    if (previousInput === '' || currentInput === '' || currentInput === '-') return;
    
    let result = 0;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    
    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                currentInput = "Error";
                operator = null;
                previousInput = '';
                updateDisplay();
                setTimeout(clearDisplay, 1500);
                return;
            }
            result = prev / current;
            break;
    }
    
    // Round to handle JS floating point issues
    result = Math.round(result * 100000) / 100000;
    
    currentInput = result.toString();
    operator = null;
    previousInput = '';
    
    updateDisplay();
    
    if (showConfetti) {
        triggerConfetti();
    }
}

// Fun Confetti Animation
function triggerConfetti() {
    const colors = ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#6a4c93'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        
        // Random properties
        const color = colors[Math.floor(Math.random() * colors.length)];
        const left = Math.random() * 100 + 'vw';
        const animationDuration = Math.random() * 3 + 2 + 's';
        const size = Math.random() * 10 + 5 + 'px';
        
        confetti.style.backgroundColor = color;
        confetti.style.left = left;
        confetti.style.width = size;
        confetti.style.height = size;
        confetti.style.animation = `fall ${animationDuration} linear forwards`;
        
        // Random shapes (circles or squares)
        if (Math.random() > 0.5) {
            confetti.style.borderRadius = '50%';
        }
        
        document.body.appendChild(confetti);
        
        // Remove element after animation
        setTimeout(() => {
            confetti.remove();
        }, parseFloat(animationDuration) * 1000);
    }
}

// Add keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9' || e.key === '.') {
        appendNumber(e.key);
    } else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        appendOperator(e.key);
    } else if (e.key === 'Enter' || e.key === '=') {
        calculate();
    } else if (e.key === 'Backspace') {
        deleteLast();
    } else if (e.key === 'Escape' || e.key.toLowerCase() === 'c') {
        clearDisplay();
    }
});
