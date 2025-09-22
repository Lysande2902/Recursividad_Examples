// index.js
// Este archivo sirve como punto de entrada para calcular el factorial usando la clase FactorialCalculator.

const FactorialCalculator = require('./FactorialCalculator');

// Ejemplo de uso:
try {
    const numero = 5; // Puedes cambiar este número para probar otros casos
    const resultado = FactorialCalculator.calculate(numero);
    console.log(`El factorial de ${numero} es: ${resultado}`);
} catch (error) {
    console.error(error.message);
}