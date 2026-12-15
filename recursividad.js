//Función no recursiva
function buscarLlaveIterativo(caja) {
    const pila = [caja];

    while (pila.length > 0) {
        // Obtenemos el ultimo elemento de la pila y se elimina
        const actual = pila.pop();

        // Buscamos que hay dentro de la caja
        for (const item of actual.contenido) {
            if (item.tipo === "llave")
                return true; // Encontramos la llave
            if (item.tipo === "caja") 
                pila.push(item); // Si es otra caja, la añadimos a la pila 
        }
    }

    return false; //No se encontró la llave
}

// Función recursiva
function buscarLlaveRecursivo(caja) {
    for (const item of caja.contenido) {
        if (item.tipo === "llave")
            return true; // Encontramos la llave

        if (item.tipo === "caja")
            if (buscarLlaveRecursivo(item)) // Buscar dentro de la sub-caja con recursividad
                return true;
    }
    return false; // No se encontró la llave
}

// Así se ve una caja que contiene otras cajas dentro, la cual
// una de ellas contiene la llave.
const caja = {
  tipo: "caja",
  contenido: [
    { tipo: "caja", contenido: [
        { tipo: "caja", contenido: [{ tipo: "llave" }] },
        { tipo: "otro" }
    ]},
    { tipo: "caja", contenido: [] },
    { tipo: "otro" }
  ]
};

console.log(buscarLlaveIterativo(caja));
console.log(buscarLlaveRecursivo(caja));

/*  NOTAS
    
    NOTA 1: Una función recursiva es una función la cual se llama a si misma
            dentro de su propio cuerpo.

    NOTA 2: Al definir una función recursiva se debe indicar cuándo parar la 
            recursividad (para no crear un bucle infinito).

            Por eso se dice que "cada función recursiva tiene dos partes":
                1. El caso base.
                2. El caso recursivo.

            Aunque hay funciones recursivas que pueden llegar a tener  más de
            un "caso base" y más de un "caso recursivo", como "Fibonacci".
    
    NOTA 3: La recursividad se usa cuando ayuda a expresar la solución de forma
            más clara. No ofrece una mejora de rendimiento al utilizarla, al
            contrario, puede llegar a ser más lenta y consumir más memoria que 
            un bucle tradicional, por la pila de llamadas (call stack). 
*/