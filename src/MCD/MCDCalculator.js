// MCDCalculator.js
// Esta clase calcula el Máximo Común Divisor (MCD) de dos números enteros usando recursividad (algoritmo de Euclides).
// Documentación sencilla y validaciones claras.

class MCDCalculator {
    /*
    Reglas para el MCD:
    - Solo acepta números enteros
    - No acepta decimales, fracciones, raíces ni imaginarios
    - No acepta ceros simultáneos (al menos uno debe ser distinto de cero)
    */

    // Calcula el MCD de dos números a y b usando recursividad
    static calculate(a, b) {
        // Validaciones
        if (typeof a !== 'number' || typeof b !== 'number' || isNaN(a) || isNaN(b)) {
            throw new Error('Debes ingresar dos números válidos.');
        }
        if (!Number.isInteger(a) || !Number.isInteger(b)) {
            throw new Error('Ambos números deben ser enteros (sin decimales, fracciones ni raíces).');
        }
        if (a === 0 && b === 0) {
            throw new Error('Al menos uno de los números debe ser distinto de cero.');
        }
        // Convertimos a valores absolutos para el MCD
    a = Math.abs(a);
    b = Math.abs(b);
        // Caso base: si b es 0, el MCD es a
        if (b === 0) {
            return a;
        }
        // --- AQUÍ ESTÁ LA RECURSIVIDAD ---
        // La función se llama a sí misma con los valores (b, a % b).
        // Esto es recursivo porque el problema grande (MCD de a y b)
        // se resuelve usando el mismo problema pero más pequeño (MCD de b y a % b).
        return MCDCalculator.calculate(b, a % b);
    }

    // Devuelve el procedimiento paso a paso como un array de strings
    static getProcess(a, b) {
        if (typeof a !== 'number' || typeof b !== 'number' || isNaN(a) || isNaN(b)) {
            throw new Error('Debes ingresar dos números válidos.');
        }
        if (!Number.isInteger(a) || !Number.isInteger(b)) {
            throw new Error('Ambos números deben ser enteros (sin decimales, fracciones ni raíces).');
        }
        if (a === 0 && b === 0) {
            throw new Error('Al menos uno de los números debe ser distinto de cero.');
        }
        a = Math.abs(a);
        b = Math.abs(b);
        let pasos = [];
        function helper(x, y) {
            if (y === 0) {
                pasos.push(`MCD(${x}, 0) = ${x}`);
                return x;
            }
            pasos.push(`MCD(${x}, ${y}) = MCD(${y}, ${x} % ${y} = ${x % y})`);
            const res = helper(y, x % y);
            pasos.push(`→ MCD(${x}, ${y}) = ${res}`);
            return res;
        }
        helper(a, b);
        return pasos;
    }
}

module.exports = MCDCalculator;
