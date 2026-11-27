/* 

    FUNCIONES

    - Una función un fragmento de código paralelo al código principal, es un bloque de código que puedo invocar/llamar para ejecutar UNA tarea en específico. La ventaja principal es que ya no tengo que repetir el mismo código para la misma tarea.

    - Además de que nos permite ejecutar un mismo bloque de códigos con parámetros diferentes en cada llamado, ejemplo, tenemos una función para realizar una suma, y esa suma no tiene sentido que se haga siempre sobre los mismo valores, entonces, ahí entran los parámetros, son datos que vamos a recibir por fuera de la función, y son los que permiten que la función sea dinámica.

    - Para crear una función tenemos dos formas básicas:
        1. a través de la palabra reservada function.
        2. arrow function -> la forma moderna.

    ** Toda función tiene dos etapas:
        1. Se crea la función
        2. Se ejecuta la función.

*/



// 1º creamos la función
/* 
    Para hacer dinámica una función, debemos especificar parámetros de entrada.
    Estos parámetros podemos verlos como variables que podemos utilizar dentro de la función, pero que su valor vienen establecidos desde fuera, desde la invocación de esa función.
*/
/*
function realizarSuma(valorUno, valorDos) {
    // el bloque de código a ejecutar.
    const resultado = valorUno + valorDos;
    console.log(resultado)
}

// 2º invocar a esa función para que se ejecute
// cuando le pasamos valores a una función estos denominan Argumentos.
realizarSuma(500, 10);
realizarSuma(60, 1000);

// Regla general de la division: no se puede dividir entre 0.
function realizarDivision(valorUno, valorDos) {
    if (valorDos === 0) {
        console.log('Error: no se puede dividir entre 0.')
    } else {
        const resultado = valorUno / valorDos;
        console.log(resultado)
    }
}

realizarDivision(10, 2);
realizarDivision(10, 0);
*/

/*
    return: Esta palabra clave dentro de las funciones es fundamental en aquellos casos donde necesitamos que el resultado obtenido dentro del proceso de la función, sea devuelto al programa principal.
    Por ejemplo: crear una función, que calcule el total obtenido de un listado de precios. Luego obtener ese resultado, y calcular el promedio.
*/

/*
const listadoPrecio = [1000, 5000, 3000];

function calcularTotal() {
    let total = 0;
    for (const precio of listadoPrecio) {
        total = total + precio;
    }
    return total;
}

const total = calcularTotal();

console.log(total);
const promedio = total / listadoPrecio.length;
console.log(`El promedio es de: ${promedio}`)
*/

/*
    Crear funciones para: (recordar retornar los valores calculado al programa principal)
    1. Calcular el valor máximo de un listado de precios
    2. Calcular el valor mínimo del listado.
    - Mostrar en consola dichos valores.

*/

const listadoPrecio = [1000, 5000, 3000];
const listadoPrecio2 = [3500, 2200,1200];

function calcularMaximo(listado) {

    

        let maximo = listado[0];

        for(const precio of listado ) {
            if(precio > maximo) {
                maximo = precio;
            }
    }
    return maximo ;
 }

 function calcularMinimo(listado) {
    

    let minimo = listado[0];

    for(const precio of listado) {
        if(precio < minimo) {
            minimo = precio;
        }
    }
    return minimo;
 }

 const maximoPrecio = calcularMaximo(listadoPrecio);
 const minimoPrecio = calcularMinimo(listadoPrecio);

 console.log(`Valor Maxim0 Encontrado:${maximoPrecio}`);
 console.log(`Valor Minimo Encontrado:${minimoPrecio}`);
