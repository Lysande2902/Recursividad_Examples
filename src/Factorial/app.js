// app.js: Calculadora de factorial explicado en primera persona

// Aquí defino una clase para calcular el factorial usando recursividad.
// La recursividad es simple: la función se llama a sí misma con n-1 hasta llegar a 1.
class FactorialCalculator {
    // Esta función calcula el factorial de un número.
    static calculate(n) {
        // VALIDACIONES: Solo acepto números enteros no negativos.
        if (typeof n !== 'number' || isNaN(n)) {
            throw new Error('Debes ingresar un número válido.');
        }
        if (!Number.isInteger(n)) {
            throw new Error('El número debe ser entero.');
        }
        if (n < 0) {
            throw new Error('El factorial no está definido para números negativos.');
        }
        // Caso base: 0! y 1! valen 1.
        if (n === 0 || n === 1) {
            return 1;
        }
        // Llamada recursiva: multiplico n por el factorial de n-1.
        return n * FactorialCalculator.calculate(n - 1);
    }

    // Esta función devuelve el proceso paso a paso como un arreglo de textos.
    static getProcess(n) {
        // VALIDACIONES: igual que arriba.
        if (typeof n !== 'number' || isNaN(n)) {
            throw new Error('Debes ingresar un número válido.');
        }
        if (!Number.isInteger(n)) {
            throw new Error('El número debe ser entero.');
        }
        if (n < 0) {
            throw new Error('El factorial no está definido para números negativos.');
        }
        let pasos = [];
        // Esta función auxiliar me ayuda a guardar cada paso de la recursión.
        function helper(x) {
            if (x === 0 || x === 1) {
                pasos.push(`${x}! = 1`);
                return 1;
            }
            pasos.push(`${x}! = ${x} × ${(x-1)}!`);
            const res = x * helper(x - 1);
            pasos.push(`→ ${x}! = ${res}`);
            return res;
        }
        helper(n);
        return pasos;
    }
}

// Cuando el usuario da click en calcular, valido y muestro el resultado.
document.getElementById('btnCalcular').addEventListener('click', function() {
    const input = document.getElementById('inputNumero');
    const resultadoDiv = document.getElementById('resultado');
    const procesoDiv = document.getElementById('proceso');
    procesoDiv.textContent = '';
    const valorStr = input.value;
    // VALIDACIONES: reviso que sea un número entero no negativo y no muy grande.
    if (valorStr.trim() === '' || isNaN(Number(valorStr))) {
        resultadoDiv.textContent = 'Por favor, ingresa un número entero válido.';
        return;
    }
    const valor = Number(valorStr);
    if (!Number.isInteger(valor) || valor < 0) {
        resultadoDiv.textContent = 'El número debe ser un entero mayor o igual a cero.';
        return;
    }
    if (!isFinite(valor)) {
        resultadoDiv.textContent = 'El valor es demasiado grande.';
        return;
    }
    try {
        const resultado = FactorialCalculator.calculate(valor);
        resultadoDiv.textContent = `El factorial de ${valor} es: ${resultado}`;
    } catch (error) {
        resultadoDiv.textContent = error.message;
    }
});

// Cuando el usuario da click en ver proceso, valido y muestro el paso a paso.
document.getElementById('btnProceso').addEventListener('click', function() {
    const input = document.getElementById('inputNumero');
    const procesoDiv = document.getElementById('proceso');
    const resultadoDiv = document.getElementById('resultado');
    procesoDiv.textContent = '';
    const valorStr = input.value;
    if (valorStr.trim() === '' || isNaN(Number(valorStr))) {
        procesoDiv.textContent = 'Por favor, ingresa un número entero válido.';
        return;
    }
    const valor = Number(valorStr);
    try {
        const pasos = FactorialCalculator.getProcess(valor);
        procesoDiv.innerHTML = pasos.map(p => `<div>${p}</div>`).join('');
    } catch (error) {
        procesoDiv.textContent = error.message;
    }
});
