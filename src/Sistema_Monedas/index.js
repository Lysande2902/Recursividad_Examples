// index.js
// Ejemplo de uso de SistemaMonedasCalculator para Node.js

const SistemaMonedasCalculator = require('./SistemaMonedasCalculator');

// Ejemplo: pago de 100, costo 73.26
const pago = 100.00;
const costo = 73.26;
const cambio = Math.round((pago - costo) * 100); // en centavos

const resultado = SistemaMonedasCalculator.calcularCambio(cambio);
console.log(`Cambio a devolver: ${(cambio / 100).toFixed(2)} pesos`);
SistemaMonedasCalculator.nombres.forEach((nombre, i) => {
    console.log(`${resultado[i]} moneda(s) de ${nombre}`);
});