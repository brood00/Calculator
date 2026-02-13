const display = document.querySelector('.display')
const calculatorBtns = document.querySelectorAll('.btn__calculator')
let currentInput = ''

// RU - Отрисовывает результат при сложении делении вычинае и умножении и если есть высящий знак то игнорирует его
// EN - Displays the result of addition, division, and multiplication, and if there is a leading sign, it ignores it.

function displayСalculation() {
    const operators = ['+', '-', '*', '/']
    const lastSymDisplay = currentInput.at(-1)
    if (operators.includes(lastSymDisplay)) {
        currentInput = currentInput.slice(0, -1)
    }
    let res = eval(currentInput)
    currentInput = res.toString()
    display.textContent = res
}


// RU - Логика при нажатии на кнопку C и =, если строка пустая первый знак оператор(кроме минуса) то он не будет отображаться, если выражение 3+3+ и добавляется еще один оператор то он не будет отображаться (2 оператора подрят - 2 не отображается), если в примере уже есть '.' то вторая точка не будет отображаться (в одном примере нельзя чтоб было 2 точки а в выражении можно), и обычное добавление в переменну currentInput и отображение в display

// EN - The logic for "C" and "=" buttons ensures that if the string is empty, the first operator (except minus) won't be displayed; if the expression is "3+3+" and another operator is added, it won't be displayed (no two operators in a row); if there's already a "." then a second dot won't be displayed (only one dot per number allowed, but multiple allowed in an expression); and handles the standard addition to the currentInput variable and the display.

function handleInput(value) {

    // Условие если нажали на C
    if (value === 'C') {
        currentInput = ''
        display.textContent = ''
        console.log(currentInput);
        return
    }

    // Условие если нажали на =
    if (value === '=') {
        try {
            displayСalculation()
        } catch (e) {
            display.textContent = 'Ошибка'
            currentInput = ''
            console.log(e.message);
        }
        return
    }

    const forbiddenFirst = ['+', '*', '/', '.', '=']
    if (currentInput === '' && forbiddenFirst.includes(value)) return

    const operators = ['+', '-', '*', '/']
    const lastSymDisplay = currentInput.at(-1)

    if (operators.includes(lastSymDisplay) && operators.includes(value)) return

    if (value === '.') {
        const parts = currentInput.split(/[\+\-\*\/]/)
        const currentNumber = parts.at(-1)
        if (currentNumber.includes('.')) return
    }

    currentInput += value
    display.textContent = currentInput
}

// RU - При нажатии на Backspace - удаляется последний символ, При нажатии на Enter выводится ответ выражения
// EN - Pressing Backspace deletes the last character. Pressing Enter displays the answer to the expression.

function keyEvent() {
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && currentInput.length > 0) {
            currentInput = currentInput.slice(0, -1)
            display.textContent = currentInput
        }
        if (e.key === 'Enter' && currentInput.length > 0) {
            displayСalculation()
        }
    })
}

// RU - Ищем все кнопки
// EN - Search all buttons

calculatorBtns.forEach((btn) => {

    btn.addEventListener('click', () => {
        handleInput(btn.textContent)
    })
})

keyEvent()

// RU - Если нажата кнопка (на клавиатуре) C (любой раскладки и регистра) - то поле очищается, если нажата кнопка (на клавиатуре) '=' то выводится результат выражения, при нажатии на кнопки на клавиатуре (только цифры и операторы) - они выводятся на экран калькулятора

// EN - If the C key (on the keyboard) is pressed (any layout and register), the field is cleared; if the '=' key (on the keyboard) is pressed, the result of the expression is displayed; when pressing the keys on the keyboard (only numbers and operators), they are displayed on the calculator screen.
document.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase()
    if (key === 'c' || e.code === 'KeyC') {
        display.textContent = ''
        currentInput = ''
    }

    if (e.key === '=') {
        displayСalculation()
    }

    const allowedKey = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '+', '-', '*', '/']
    if (!allowedKey.includes(e.key)) return
    handleInput(e.key)
})
