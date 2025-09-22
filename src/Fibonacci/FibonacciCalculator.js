// FibonacciCalculator.js
// Esta clase calcula el término n de la sucesión de Fibonacci usando recursividad.
// Documentación sencilla y validaciones claras.

class FibonacciCalculator {
    /*
    Reglas para Fibonacci:
    - Solo acepta números enteros
    - No acepta negativos
    - No acepta decimales, fracciones, raíces ni imaginarios
    - n >= 0
    */

    // Calcula el término n de Fibonacci de forma recursiva con memoización
    static MAX_N = 35; // Límite superior para evitar bloqueos y asegurar fluidez

    static calculate(n, memo = {}) {
        // Validaciones
        if (typeof n !== 'number' || isNaN(n)) {
            throw new Error('Debes ingresar un número válido.');
        }
        if (!Number.isInteger(n)) {
            throw new Error('El número debe ser un entero (sin decimales, fracciones ni raíces).');
        }

        if (n < 0) {
            throw new Error('No se aceptan números negativos.');
        }
        if (n > FibonacciCalculator.MAX_N) {
            throw new Error(`El número máximo permitido es ${FibonacciCalculator.MAX_N}.`);
        }

        // Caso base: F(0) = 0, F(1) = 1
        if (n === 0) {
            return 0;
        }
        if (n === 1) {
            return 1;
        }

        // Memoización: si ya calculamos este valor, lo devolvemos
        if (memo[n] !== undefined) {
            return memo[n];
        }

        // Aquí está la recursividad:
        // El término n se calcula sumando los dos anteriores,
        // usando la misma función para n-1 y n-2.
        // Gracias a la memoización, cada valor solo se calcula una vez.
        memo[n] = FibonacciCalculator.calculate(n - 1, memo) + FibonacciCalculator.calculate(n - 2, memo);
        return memo[n];
    }
}

module.exports = FibonacciCalculator;
