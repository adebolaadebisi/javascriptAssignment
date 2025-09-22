function basicCalculator() {
   const firstNum = prompt("Enter your first number") 
   const secondNum = prompt("Enter your second number")
    let number1 = 15;
    let number2 = 5;

    let addition = 15 + 5;       
    let subtraction = 15 - 5;    
    let multiplication = 15 * 5; 
    let division = 15 / 5;       
    let remainder = 20 % 5;     
    let output = `
        <strong>Arithmetic Operators:</strong><br><br>
        a = ${firstNum}, b = ${secondNum}<br><br>
        Addition (firstNum + secondNum): ${addition}<br>
        Subtraction (firstNum - secondNum): ${subtraction}<br>
        Multiplication (firstNum * secondNum): ${multiplication}<br>
        Division (firstNum / secondNum): ${division.toFixed(3)}<br>
        Remainder/Modulo (firstNum % secondNum): ${remainder}<br>
    `;
    document.getElementById('calculator').innerHTML = output;
}