// Create a small calculator which performs operations such as Addition, Subtraction, Multiplication and Division using class.

class Calculator {
  calculate(a, b, operation) {
    if (operation === "add") return a + b;
    else if (operation === "subtract") return a - b;
    else if (operation === "multiply") return a * b;
    else if (operation === "divide") {
      if (b === 0) return "Error: Division by zero!";
      return a / b;
    } else return "Invalid operation!";
  }
}

const calc = new Calculator();
console.log(calc.calculate(10, 5, "add"));       
console.log(calc.calculate(10, 5, "subtract"));  
console.log(calc.calculate(10, 5, "multiply"));  
console.log(calc.calculate(10, 5, "divide")); 
