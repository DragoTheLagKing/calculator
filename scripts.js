const screen = document.querySelector('.screen');
const buttons = document.querySelector('.buttons');
let currentInput = '';
let displayValue = '';
let justCalculated = false;

const buttonValues = [
    '1', '2', 'C', '3',
    '4', '×', '5', '6',
    '/', '7', '8', '-',
    '9', '0', '+', '=',
    '.', '±',
];

function createButtons() {
    buttonValues.forEach(value => {
        const button = document.createElement('button');
        button.textContent = value;
        button.addEventListener('click', () => handleButtonClick(value));
        buttons.appendChild(button);
    });
}

function handleButtonClick(value) {
    screen.classList.remove('result');

    if (value === 'C') {
        currentInput = '';
        displayValue = '';
        justCalculated = false;
    } else if (value === '=') {
        try {
            const expression = currentInput.replace(/×/g, '*');
            const result = evaluateExpression(expression);
            currentInput = result;
            displayValue = result;
            justCalculated = true;
            screen.classList.add('result');
        } catch {
            currentInput = '';
            displayValue = 'Error';
            justCalculated = true;
            screen.classList.add('result');
        }
    } else {
        if (justCalculated && !isOperator(value)) {
            currentInput = '';
            displayValue = '';
        }
        
        justCalculated = false;

        if (value === '×') {
            currentInput += '*';
            displayValue += ' × ';
        } else if (value === '±') {
            if (currentInput !== '' && currentInput !== 'Error') {
                if (currentInput.startsWith('-')) {
                    currentInput = currentInput.substring(1);
                } else {
                    currentInput = '-' + currentInput;
                }
            }
            displayValue = currentInput;
        } else {
            currentInput += value;
            displayValue += value;
        }
    }

    screen.textContent = displayValue;
}

function isOperator(value) {
    return ['+', '-', '×', '/', '='].includes(value);
}

function evaluateExpression(expression) {
    const operators = ['+', '-', '*', '/'];
    const sanitizedExpression = expression.replace(/[^-()\d/*+.]/g, '');
    const parts = sanitizedExpression.match(/(\d+\.?\d*)|[+\-*/]/g);
    
    if (!parts || parts.length === 0) return '';
    
    let result = parseFloat(parts[0]);
    for (let i = 1; i < parts.length; i += 2) {
        const operator = parts[i];
        const nextNum = parseFloat(parts[i + 1]);
        if (isNaN(nextNum)) continue;
        
        switch (operator) {
            case '+': result += nextNum; break;
            case '-': result -= nextNum; break;
            case '*': result *= nextNum; break;
            case '/':
                if (nextNum === 0) throw new Error("Division by zero");
                result /= nextNum;
                break;
        }
    }
    return result.toString();
}

createButtons();
screen.textContent = displayValue;
