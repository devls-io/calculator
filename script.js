class Calculator{
    constructor(){
        this.currentInput = "";
        this.previousInput = ""
        this.operator = ""
        this.resultCalculated = false
    }

    getDisplayValue(){
        return this.previousInput + (this.operator ? `${this.operator}` : '') + this.currentInput || "0"
    }

    handleNumber(value){
        if(this.resultCalculated){
            this.currentInput = value
            this.resultCalculated = false
        } else{
            this.currentInput += value
        }
    }

    handleOperator(value){
        // 1. Condição de erro: começar com um operador
        if(this.currentInput === "" && this.previousInput === "") return

        // 2. Condição troca de operadores

        if(this.operator && this.currentInput === ""){
            this.operator = value
            this.resultCalculated = false
            return
        }

        // 3. Condição casos como (5+5+)
        // Aqui currentInput não está vazio
        if(this.currentInput !== ""){
            this.previousInput = this.previousInput !== "" ? this.operate() : this.currentInput

            this.currentInput = ""
            this.operator = value
            this.resultCalculated = false
            return
        }

    }

    handleEqual(){
        if(this.previousInput && this.currentInput && this.operator){
            this.currentInput = this.operate() // mostrar no display
            this.previousInput = ""
            this.operator = ""
            this.resultCalculated = true
        }
    }

    operate(){
        const a = parseFloat(this.previousInput)
        const b = parseFloat(this.currentInput)

        const operations = {
            "+": (a,b)=> a + b,
            "-": (a,b)=> a - b,
            "*": (a,b)=> a * b,
            "/": (a,b)=> b !== 0 ? a / b : "Erro, divisão por 0"

        }

        let result = operations[this.operator] ? operations[this.operator](a,b): ""

        return typeof result === "number" ? parseFloat(result.toFixed(2)) : result;
    }

    handleClear() {
        this.currentInput = "";
        this.previousInput = "";
        this.operator = "";
        this.resultCalculated = false;
    }

    handleBackspace() {
        this.currentInput = this.currentInput.slice(0, -1);
    }

}

class CalculatorUI{
    constructor(){
        this.calculator = new Calculator(); // nossa calculadora
        this.display = document.querySelector('#currentInput')
        this.buttons = document.querySelectorAll("button")
        this.init() // inicia
        this.updateDisplay() // atualizar o display
    }

    init(){
        this.buttons.forEach(button=> {
            button.addEventListener("click", ()=> this.handleButtonClick(button.getAttribute("data-value")))
        })
        // para o teclado
        document.addEventListener("keydown", (e)=> this.handleKeyPress(e))
    }

    // passar o valor para o display no html
    updateDisplay(){
        this.display.textContent = this.calculator.getDisplayValue()
    }

    handleButtonClick(value){
        if (value >= "0" && value <= "9") this.calculator.handleNumber(value);
        if (value === "." && !this.calculator.currentInput.includes(".")) this.calculator.handleNumber(value);
        if (["+", "-", "*", "/"].includes(value)) this.calculator.handleOperator(value);
        if (value === "=") this.calculator.handleEqual();
        if (value === "C") this.calculator.handleClear();
        if (value === "backspace") this.calculator.handleBackspace();
        this.updateDisplay();
    }

    handleKeyPress(e){
        const key = e.key // pega a tecla pressionada
        const keyMap = { "Enter": "=", "Backspace": "backspace", "Escape": "C" }; // para teclas especiais
        const value = keyMap[key] || key; // pegamos o valor

        // procuramos o botão que corresponde a aquele valor
        const button = document.querySelector(`button[data-value="${value}"]`)
        if(button) button.click(); // simula um click
    }
}

// Cria a calculadora ao carregar a página
document.addEventListener("DOMContentLoaded", ()=> new CalculatorUI())

