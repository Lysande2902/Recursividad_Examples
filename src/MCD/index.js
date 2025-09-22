// index.js
// Este archivo sirve como punto de entrada para calcular el MCD usando la clase MCDCalculator.

const MCDCalculator = require('./MCDCalculator');

// Ejemplo de uso:
try {
    const a = 48; // Cambia este número para probar otros casos
    const b = 18; // Cambia este número para probar otros casos
    const resultado = MCDCalculator.calculate(a, b);
    console.log(`El MCD de ${a} y ${b} es: ${resultado}`);
} catch (error) {
    console.error(error.message);
}