// TorresHanoiCalculator.js
// Calcula y muestra los pasos para resolver las Torres de Hanoi de forma recursiva.
// Documentación sencilla y validaciones claras.

class TorresHanoiCalculator {
    // Devuelve los pasos para mover n discos de origen a destino usando auxiliar
    static resolver(n, origen = 'A', destino = 'C', auxiliar = 'B', pasos = []) {
        if (typeof n !== 'number' || isNaN(n) || !Number.isInteger(n) || n < 1) {
            throw new Error('El número de discos debe ser un entero positivo.');
        }
        if (n === 1) {
            pasos.push(`Mover disco 1 de ${origen} a ${destino}`);
            return pasos;
        }
        // Recursividad: mueve n-1 discos a auxiliar
        TorresHanoiCalculator.resolver(n - 1, origen, auxiliar, destino, pasos);
        pasos.push(`Mover disco ${n} de ${origen} a ${destino}`);
        // Recursividad: mueve n-1 discos de auxiliar a destino
        TorresHanoiCalculator.resolver(n - 1, auxiliar, destino, origen, pasos);
        return pasos;
    }
}

// Exportar para Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TorresHanoiCalculator;
}
