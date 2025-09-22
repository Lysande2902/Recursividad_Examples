// app.js: Sistema de monedas explicado en primera persona

// Aquí defino una clase para calcular el cambio óptimo usando recursividad.
// La recursividad es de tipo de cola (tail recursion), porque la llamada recursiva es la última instrucción de la función.
class SistemaMonedasCalculator {
    // Estas son las denominaciones de monedas y billetes que puedo entregar (en centavos).
    static denominaciones = [10000, 5000, 2000, 1000, 500, 100, 50, 20, 1];
    // Y estos son los nombres que muestro al usuario.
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

    // Esta función es recursiva: va calculando cuántas monedas de cada denominación entregar.
    // Llama a sí misma con el cambio restante y el siguiente tipo de moneda.
    static calcularCambio(cambio, idx = 0, resultado = []) {
        // Caso base: si ya revisé todas las denominaciones, regreso el resultado.
        if (idx >= SistemaMonedasCalculator.denominaciones.length) {
            return resultado;
        }
        // Calculo cuántas monedas de este tipo puedo dar.
        const valorMoneda = SistemaMonedasCalculator.denominaciones[idx];
        const cantidad = Math.floor(cambio / valorMoneda);
        resultado.push(cantidad);
        // Si ya no hay cambio que entregar, lleno el resto con ceros y termino.
        if (cambio === 0) {
            for (let i = idx + 1; i < SistemaMonedasCalculator.denominaciones.length; i++) {
                resultado.push(0);
            }
            return resultado;
        }
        // Llamada recursiva: resto lo que ya entregué y paso a la siguiente moneda.
        return SistemaMonedasCalculator.calcularCambio(cambio - cantidad * valorMoneda, idx + 1, resultado);
    }
}

// Aquí escucho el click del botón para calcular el cambio.
document.getElementById('btnCalcular').addEventListener('click', function() {
    // Tomo los valores que el usuario ingresó.
    const inputCosto = document.getElementById('inputCosto');
    const inputPago = document.getElementById('inputPago');
    const resultadoDiv = document.getElementById('resultado');
    const desgloseDiv = document.getElementById('desglose');
    desgloseDiv.textContent = '';
    const costo = Number(inputCosto.value);
    const pago = Number(inputPago.value);

    // VALIDACIONES: Aquí reviso que los datos sean correctos antes de hacer nada.
    // 1. Ambos campos deben estar llenos.
    if (inputCosto.value.trim() === '' || inputPago.value.trim() === '') {
        resultadoDiv.textContent = 'Por favor, ingresa ambos valores.';
        return; // Si no, no hago nada más.
    }
    // 2. Ambos deben ser números.
    if (isNaN(costo) || isNaN(pago)) {
        resultadoDiv.textContent = 'Ambos valores deben ser números.';
        return;
    }
    // 3. No permito valores infinitos o muy grandes/pequeños.
    if (!isFinite(costo) || !isFinite(pago)) {
        resultadoDiv.textContent = 'Los valores son demasiado grandes o pequeños.';
        return;
    }
    // 4. No permito negativos.
    if (costo < 0 || pago < 0) {
        resultadoDiv.textContent = 'No se permiten valores negativos.';
        return;
    }
    // 5. El pago debe ser suficiente.
    if (pago < costo) {
        resultadoDiv.textContent = 'El pago debe ser mayor o igual al costo.';
        return;
    }
    // 6. Limito el rango máximo para evitar errores.
    if (costo > 1000000 || pago > 1000000) {
        resultadoDiv.textContent = 'Los valores no deben superar 1,000,000.';
        return;
    }

    // Si todo está bien, calculo el cambio en centavos.
    const cambio = Math.round((pago - costo) * 100); // en centavos
    resultadoDiv.textContent = `Cambio a devolver: ${(cambio / 100).toFixed(2)} pesos`;

    // Aquí llamo a la función recursiva para obtener el desglose de monedas.
    const resultado = SistemaMonedasCalculator.calcularCambio(cambio);

    // Muestro el resultado en una tabla, solo si hay monedas que entregar.
    const filas = SistemaMonedasCalculator.nombres.map((nombre, i) => {
        if (resultado[i] > 0) {
            return `<tr><td class="tabla-cantidad">${resultado[i]}</td><td class="tabla-nombre">${nombre}</td></tr>`;
        }
        return '';
    }).join('');
    if (filas.trim() === '') {
        desgloseDiv.innerHTML = '<div style="color:#b2bec3;">No hay monedas que entregar.</div>';
    } else {
        desgloseDiv.innerHTML = `
        <table class="tabla-monedas">
            <thead><tr><th>Cantidad</th><th>Denominación</th></tr></thead>
            <tbody>${filas}</tbody>
        </table>`;
    }
});
