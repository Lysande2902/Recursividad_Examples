// index.js: Porcentaje recursivo explicado en primera persona

// Cuando la página está lista, escucho el click del botón para calcular el porcentaje.
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('btnCalcular').addEventListener('click', function() {
        // Tomo los valores que el usuario ingresó.
        const inputCantidad = document.getElementById('inputCantidad');
        const inputPorcentaje = document.getElementById('inputPorcentaje');
        const resultadoDiv = document.getElementById('resultado');
        const cantidadStr = inputCantidad.value;
        const porcentajeStr = inputPorcentaje.value;

        // VALIDACIONES: Aquí reviso que los datos sean correctos antes de hacer nada.
        if (cantidadStr.trim() === '' || porcentajeStr.trim() === '' || isNaN(Number(cantidadStr)) || isNaN(Number(porcentajeStr))) {
            resultadoDiv.textContent = 'Por favor, ingresa ambos valores correctamente.';
            return;
        }
        const cantidad = Number(cantidadStr);
        const porcentaje = Number(porcentajeStr);
        if (!isFinite(cantidad) || !isFinite(porcentaje)) {
            resultadoDiv.textContent = 'Los valores son demasiado grandes o pequeños.';
            return;
        }
        if (cantidad < 0) {
            resultadoDiv.textContent = 'La cantidad no puede ser negativa.';
            return;
        }
        if (porcentaje < 0) {
            resultadoDiv.textContent = 'El porcentaje no puede ser negativo.';
            return;
        }
        if (porcentaje > 10000) {
            resultadoDiv.textContent = 'El porcentaje es demasiado grande.';
            return;
        }

        // Aquí hago el cálculo usando recursividad simple (tipo cola):
        // Sumo (cantidad/100) tantas veces como indique el porcentaje.
        function rec(cant, porc, acc = 0, sum = 0) {
            if (acc === porc) return sum;
            return rec(cant, porc, acc + 1, sum + cant / 100);
        }
        const resultado = rec(cantidad, porcentaje);

        // Muestro el resultado al usuario.
        resultadoDiv.textContent = `${porcentaje}% de ${cantidad} es ${resultado.toFixed(2)}`;
    });
});