// index.js
// Este archivo sirve como punto de entrada para calcular Fibonacci usando la clase FibonacciCalculator.

const FibonacciCalculator = require('./FibonacciCalculator');

// Ejemplo de uso:
try {
    const numero = 7; // Cambia este número para probar otros casos
    const resultado = FibonacciCalculator.calculate(numero);
    console.log(`El término ${numero} de Fibonacci es: ${resultado}`);
} catch (error) {
    console.error(error.message);
}