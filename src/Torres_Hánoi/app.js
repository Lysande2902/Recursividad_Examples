// app.js: Torres de Hanoi explicado en primera persona

// Aquí defino una clase para resolver el problema de las Torres de Hanoi usando recursividad.
// La recursividad aquí es de tipo múltiple (llamada a sí misma dos veces en cada paso, no de cola).
class TorresHanoiCalculator {
    // Esta función resuelve el problema y va guardando los pasos en un arreglo.
    static resolver(n, origen = 'A', destino = 'C', auxiliar = 'B', pasos = []) {
        // VALIDACIÓN: Solo acepto números enteros positivos.
        if (typeof n !== 'number' || isNaN(n) || !Number.isInteger(n) || n < 1) {
            throw new Error('El número de discos debe ser un entero positivo.');
        }
        // Caso base: si solo hay un disco, lo muevo directamente.
        if (n === 1) {
            pasos.push(`Mover disco 1 de ${origen} a ${destino}`);
            return pasos;
        }
        // Llamadas recursivas: muevo n-1 discos al auxiliar, luego el disco grande, luego n-1 al destino.
        TorresHanoiCalculator.resolver(n - 1, origen, auxiliar, destino, pasos);
        pasos.push(`Mover disco ${n} de ${origen} a ${destino}`);
        TorresHanoiCalculator.resolver(n - 1, auxiliar, destino, origen, pasos);
        return pasos;
    }
}

// Aquí escucho el click del botón para calcular los pasos.
document.getElementById('btnCalcular').addEventListener('click', function() {
    // Tomo el número de discos que el usuario ingresó.
    const input = document.getElementById('inputDiscos');
    const resultadoDiv = document.getElementById('resultado');
    const visualDiv = document.getElementById('visualizacion');
    resultadoDiv.textContent = '';
    visualDiv.innerHTML = '';
    const n = Number(input.value);

    // VALIDACIONES: Aquí reviso que el dato sea correcto antes de hacer nada.
    if (input.value.trim() === '') {
        resultadoDiv.textContent = 'Por favor, ingresa el número de discos.';
        return;
    }
    if (isNaN(n)) {
        resultadoDiv.textContent = 'El valor debe ser un número.';
        return;
    }
    if (!isFinite(n)) {
        resultadoDiv.textContent = 'El valor es demasiado grande o pequeño.';
        return;
    }
    if (!Number.isInteger(n)) {
        resultadoDiv.textContent = 'El número de discos debe ser un entero.';
        return;
    }
    if (n < 1 || n > 8) {
        resultadoDiv.textContent = 'El número de discos debe estar entre 1 y 8.';
        return;
    }

    // Si todo está bien, resuelvo el problema recursivamente y muestro los pasos.
    const pasos = TorresHanoiCalculator.resolver(n);
    resultadoDiv.textContent = `Total de movimientos: ${pasos.length}`;
    visualDiv.innerHTML = pasos.map(p => `<div class="paso-hanoi">${p}</div>`).join('');
    mostrarTorresAnimado(n, pasos);
});

// Visualización animada de las torres
function mostrarTorresAnimado(n, pasos) {
    const visualDiv = document.getElementById('visualizacion');
    // Estado inicial: todos los discos en la torre A
    let torres = [[], [], []];
    for (let i = n; i >= 1; i--) torres[0].push(i);
    let pasoActual = 0;
    const render = () => {
        visualDiv.innerHTML = `
        <div class="torre-hanoi">
            ${[0,1,2].map(idx => `
                <div class="torre">
                    <div class="varilla"></div>
                    ${torres[idx].map(disco => `<div class="disco" style="width:${40+disco*20}px"></div>`).join('')}
                    <div class="base-torre"></div>
                </div>
            `).join('')}
        </div>
        <div style="margin-top:18px;">${pasos[pasoActual] ? `<span class="paso-hanoi">${pasos[pasoActual]}</span>` : ''}</div>
        <div style="margin-top:10px;">
            <button id="btnPrev" ${pasoActual===0?'disabled':''}>Anterior</button>
            <button id="btnNext" ${pasoActual===pasos.length?'disabled':''}>Siguiente</button>
        </div>
        `;
        document.getElementById('btnPrev').onclick = () => {
            if (pasoActual > 0) {
                moverDisco(torres, pasos[pasoActual-1], true);
                pasoActual--;
                render();
            }
        };
        document.getElementById('btnNext').onclick = () => {
            if (pasoActual < pasos.length) {
                moverDisco(torres, pasos[pasoActual], false);
                pasoActual++;
                render();
            }
        };
    };
    render();
}

function moverDisco(torres, paso, reverso) {
    if (!paso) return;
    // Ejemplo: "Mover disco 2 de A a C"
    const match = paso.match(/disco (\d+) de (\w) a (\w)/);
    if (!match) return;
    const disco = parseInt(match[1]);
    const from = match[2];
    const to = match[3];
    const idxFrom = {A:0,B:1,C:2}[reverso?to:from];
    const idxTo = {A:0,B:1,C:2}[reverso?from:to];
    // Remover disco del origen y ponerlo en destino
    torres[idxTo].push(torres[idxFrom].pop());
}
