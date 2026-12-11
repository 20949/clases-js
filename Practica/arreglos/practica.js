/* 

    A partir del siguiente arreglo, obtener:
        1- El valor máximo
        2- El valor mínimo.
        3- El total y promedio de los valores.

        * Mostrar los resultado en consola.

*/

let listadoPrecios = [1000, 2300, 5000, 1000, 1500, 700];

let valorMaximo = listadoPrecios[0]; // referencia inicial para poder comparar.
let valorMinimo = listadoPrecios[0];
let contador = 0;

for (const precio of listadoPrecios) {

    if (precio > valorMaximo) {
        valorMaximo = precio;
    }

    if (precio < valorMinimo) {
        valorMinimo = precio;
    }

    contador = contador + precio;

}

// ya obtengo los valores.

console.log(`El valor más alto encontrado es de: ${valorMaximo}`)
console.log(`El valor más bajo encontrado es de: ${valorMinimo}`)
console.log(`El total de valores es de: ${contador}`)
console.log(`El promedio de valores es de: ${contador / listadoPrecios.length}`)