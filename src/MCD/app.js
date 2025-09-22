// app.js: Lógica para la interfaz gráfica de la calculadora de MCD


// Clase MCDCalculator incluida directamente para compatibilidad con navegador
class MCDCalculator {
    static calculate(a, b) {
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

document.getElementById('btnCalcular').addEventListener('click', function() {
    const inputA = document.getElementById('inputA');
    const inputB = document.getElementById('inputB');
    const resultadoDiv = document.getElementById('resultado');
    const procesoDiv = document.getElementById('proceso');
    procesoDiv.textContent = '';
    const valorAStr = inputA.value;
    const valorBStr = inputB.value;
    // Validación: no letras, no vacíos, no negativos
    if (
        valorAStr.trim() === '' || valorBStr.trim() === '' ||
        isNaN(Number(valorAStr)) || isNaN(Number(valorBStr)) ||
        !Number.isInteger(Number(valorAStr)) || !Number.isInteger(Number(valorBStr))
    ) {
        resultadoDiv.textContent = 'Por favor, ingresa dos números enteros válidos.';
        alert('Por favor, ingresa dos números enteros válidos.');
        return;
    }
    const valorA = Number(valorAStr);
    const valorB = Number(valorBStr);
    if (valorA < 0 || valorB < 0) {
        resultadoDiv.textContent = 'No se aceptan números negativos.';
        alert('No se aceptan números negativos.');
        return;
    }
    try {
        const resultado = MCDCalculator.calculate(valorA, valorB);
        resultadoDiv.textContent = `El MCD de ${valorA} y ${valorB} es: ${resultado}`;
    } catch (error) {
        resultadoDiv.textContent = error.message;
    }
});

// Botón para mostrar el procedimiento paso a paso
document.getElementById('btnProceso').addEventListener('click', function() {
    const inputA = document.getElementById('inputA');
    const inputB = document.getElementById('inputB');
    const procesoDiv = document.getElementById('proceso');
    procesoDiv.textContent = '';
    const valorAStr = inputA.value;
    const valorBStr = inputB.value;
    // Validación: no letras, no vacíos, no negativos
    if (
        valorAStr.trim() === '' || valorBStr.trim() === '' ||
        isNaN(Number(valorAStr)) || isNaN(Number(valorBStr)) ||
        !Number.isInteger(Number(valorAStr)) || !Number.isInteger(Number(valorBStr))
    ) {
        procesoDiv.textContent = 'Por favor, ingresa dos números enteros válidos.';
        alert('Por favor, ingresa dos números enteros válidos.');
        return;
    }
    const valorA = Number(valorAStr);
    const valorB = Number(valorBStr);
    if (valorA < 0 || valorB < 0) {
        procesoDiv.textContent = 'No se aceptan números negativos.';
        alert('No se aceptan números negativos.');
        return;
    }
    try {
        const pasos = MCDCalculator.getProcess(valorA, valorB);
        procesoDiv.innerHTML = pasos.map(p => `<div>${p}</div>`).join('');
    } catch (error) {
        procesoDiv.textContent = error.message;
    }
});
