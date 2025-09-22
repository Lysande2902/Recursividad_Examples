document.addEventListener('DOMContentLoaded', function() {
// index.js: Conversor Celsius a Fahrenheit explicado en primera persona

// Cuando la página está lista, escucho el click del botón para convertir.
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('btnConvertir').addEventListener('click', function() {
        // Tomo el valor que el usuario ingresó.
        const input = document.getElementById('inputCelsius');
        const resultadoDiv = document.getElementById('resultado');
        const valorStr = input.value;

        // VALIDACIONES: Aquí reviso que el dato sea correcto antes de hacer nada.
        if (valorStr.trim() === '' || isNaN(Number(valorStr))) {
            resultadoDiv.textContent = 'Por favor, ingresa un número válido.';
            return;
        }
        const celsius = Number(valorStr);
        if (!isFinite(celsius)) {
            resultadoDiv.textContent = 'El valor es demasiado grande o pequeño.';
            return;
        }
        if (celsius < -273.15) {
            resultadoDiv.textContent = 'No puede ser menor al cero absoluto (-273.15°C).';
            return;
        }

        // Aquí hago la conversión usando recursividad simple (tipo cola):
        // Sumo el valor de Celsius 9 veces, luego divido entre 5 y sumo 32.
        function rec(c, acc = 0, sum = 0) {
            if (acc === 9) return sum / 5 + 32;
            return rec(c, acc + 1, sum + c);
        }
        const fahrenheit = rec(celsius);

        // Muestro el resultado al usuario.
        resultadoDiv.textContent = `${celsius}°C = ${fahrenheit.toFixed(2)}°F`;
    });
});