// app.js: Lógica para la interfaz gráfica de la calculadora de Fibonacci

// Clase para calcular Fibonacci (igual que en Node.js)
class FibonacciCalculator {
    static calculate(n) {
        if (typeof n !== 'number' || isNaN(n)) {
            throw new Error('Debes ingresar un número válido.');
        }
        if (!Number.isInteger(n)) {
            throw new Error('El número debe ser un entero (sin decimales, fracciones ni raíces).');
        }
        if (n < 0) {
            throw new Error('No se aceptan números negativos.');
        }
        if (n === 0) {
            return 0;
        }
        if (n === 1) {
            return 1;
        }
        return FibonacciCalculator.calculate(n - 1) + FibonacciCalculator.calculate(n - 2);
    }

    // Devuelve el proceso paso a paso como un array de strings
    static getProcess(n) {
        if (typeof n !== 'number' || isNaN(n)) {
            throw new Error('Debes ingresar un número válido.');
        }
        if (!Number.isInteger(n)) {
            throw new Error('El número debe ser un entero (sin decimales, fracciones ni raíces).');
        }
        if (n < 0) {
            throw new Error('No se aceptan números negativos.');
        }
        let pasos = [];
        function helper(x) {
            if (x === 0) {
                pasos.push(`F(0) = 0`);
                return 0;
            }
            if (x === 1) {
                pasos.push(`F(1) = 1`);
                return 1;
            }
            pasos.push(`F(${x}) = F(${x-1}) + F(${x-2})`);
            const res = helper(x - 1) + helper(x - 2);
            pasos.push(`→ F(${x}) = ${res}`);
            return res;
        }
        helper(n);
        return pasos;
    }
}

document.getElementById('btnCalcular').addEventListener('click', function() {
    const input = document.getElementById('inputNumero');
    const resultadoDiv = document.getElementById('resultado');
    const procesoDiv = document.getElementById('proceso');
    procesoDiv.textContent = '';
    const valorStr = input.value;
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
        const resultado = FibonacciCalculator.calculate(valor);
        resultadoDiv.textContent = `El término ${valor} de Fibonacci es: ${resultado}`;
    } catch (error) {
        resultadoDiv.textContent = error.message;
    }
});

document.getElementById('btnProceso').addEventListener('click', function() {
    const input = document.getElementById('inputNumero');
    const procesoDiv = document.getElementById('proceso');
    procesoDiv.textContent = '';
    const valorStr = input.value;
    if (valorStr.trim() === '' || isNaN(Number(valorStr))) {
        procesoDiv.textContent = 'Por favor, ingresa un número entero válido.';
        return;
    }
    const valor = Number(valorStr);
    if (!Number.isInteger(valor) || valor < 0) {
        procesoDiv.textContent = 'El número debe ser un entero mayor o igual a cero.';
        return;
    }
    if (!isFinite(valor)) {
        procesoDiv.textContent = 'El valor es demasiado grande.';
        return;
    }
    try {
        const pasos = FibonacciCalculator.getProcess(valor);
        procesoDiv.innerHTML = pasos.map(p => `<div>${p}</div>`).join('');
    } catch (error) {
        procesoDiv.textContent = error.message;
    }
});
