// SistemaMonedasCalculator.js
// Calcula el cambio óptimo (mínimo número de monedas) usando recursividad y las denominaciones mexicanas.
// Documentación sencilla y validaciones claras.

class SistemaMonedasCalculator {
    // Denominaciones en centavos (para evitar decimales)
    static denominaciones = [10000, 5000, 2000, 1000, 500, 100, 50, 20, 1];
    static nombres = [
        '100 pesos',
        '50 pesos',
        '20 pesos',
        '10 pesos',
        '5 pesos',
        '1 peso',
        '50 centavos',
        '20 centavos',
        '1 centavo'
    ];

    // Calcula el cambio óptimo de forma recursiva
    static calcularCambio(cambio, idx = 0, resultado = []) {
        if (idx >= SistemaMonedasCalculator.denominaciones.length) {
            return resultado;
        }
        const valorMoneda = SistemaMonedasCalculator.denominaciones[idx];
        const cantidad = Math.floor(cambio / valorMoneda);
        resultado.push(cantidad);
        // Caso base: si ya no hay cambio que dar, llenamos con ceros el resto
        if (cambio === 0) {
            for (let i = idx + 1; i < SistemaMonedasCalculator.denominaciones.length; i++) {
                resultado.push(0);
            }
            return resultado;
        }
        // Llamada recursiva con el resto del cambio
        return SistemaMonedasCalculator.calcularCambio(cambio - cantidad * valorMoneda, idx + 1, resultado);
    }
}

// Exportar para Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SistemaMonedasCalculator;
}
