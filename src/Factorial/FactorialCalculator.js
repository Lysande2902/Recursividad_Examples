// FactorialCalculator.js
// Esta clase calcula el factorial de un número usando recursividad.

class FactorialCalculator {
    /*
    Reglas del factorial:
    - Solo acepta números enteros
    - No acepta negativos
    - No acepta decimales
    - No acepta fracciones
    - No acepta raíces
    - No acepta números imaginarios
    */

    // Calcula el factorial de un número mayor o igual a cero.
    // Si el número no cumple las reglas, lanza un error con un mensaje claro.
    static calculate(n) {
        // Validación: Debe ser un número
        if (typeof n !== 'number' || isNaN(n)) {
            throw new Error('Debes ingresar un número válido.');
        }
        // Validación: No acepta decimales, fracciones ni raíces
        if (!Number.isInteger(n)) {
            throw new Error('El número debe ser un entero (sin decimales, fracciones ni raíces).');
        }
        // Validación: No acepta negativos
        if (n < 0) {
            throw new Error('El factorial no está definido para números negativos.');
        }
        // Validación: No acepta números imaginarios (en JS, solo números reales)
        // Si se intentara pasar un valor complejo, JS lo rechazaría antes

        // Caso base: el factorial de 0 o 1 es 1
        if (n === 0 || n === 1) {
            return 1;
        }

        // Aquí está la recursividad:
        // La función se llama a sí misma con n - 1.
        // Esto es recursivo porque el problema grande (factorial de n)
        // se resuelve usando el mismo problema pero más pequeño (factorial de n-1).
        return n * FactorialCalculator.calculate(n - 1);
    }
}

module.exports = FactorialCalculator;
