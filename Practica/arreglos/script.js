/*

    Arreglos: son un tipo de estructura que nos permiten almacenar información en forma de listado. Su principal ventaja es la poder almacenar más de un dato, a diferencias las variables convencionales que nos permiten almacenar un solo dato.
    
    Ejemplo:

    Variable convencional -> let nombre = "Pedro";
    let listadoNombres = ["Pedro", "Juan", "Maria", "etc.."];


    Ahora una particularidad muy importante, que para acceder a los datos del arreglo, debemos implementar indices numericos, cada elemento/dato esta almacenado en un indice especifico dentro del arreglo. 

    Ejemplo:     let listadoNombres = ["Pedro", "Juan", "Maria", "etc.."];
                    // INDICES:           0,     1    ,     2,    3, ...

    Queremos acceder a el primer elemento de ese listado: 
        - listadoNombres[0] -> "Pedro"
        - listadoNombres[1] -> "Juan"
        - listadoNombres[2] -> "Maria"

    * Los arreglos pueden almacenar todo tipo de datos, String, Number, Object, etc.. y a su vez todos mezclados.

    let datosDepartamento = ["100mt2", "Av. San martin 123", "3 habitaciones", 3000000]
    datosDepartamento[1]
*/


let listadoProductos = ["Termo Stanley", "Bombilla Acero Inoxidable"]

console.log(listadoProductos[0])
console.log(listadoProductos[1])



/*
    Métodos arreglos básicos:

    Insertar un nuevo elemento dentro de un arreglo existente.
    .push(dato): Este método nos permite insertar un nuevo elemento al arreglo, en la parte final de arreglo, es decir, a partir de la ultima posición.

*/

listadoProductos.push("Mate Imperial")
// Método para agregar al inicio del array un elemento. 
// listadoProductos.unshift("Elemento al inicio del array")

console.log(listadoProductos[2])

/* Método para eliminar un elemento (EL PRIMERO) del listado*/

//listadoProductos.shift();

/* Método para eliminar un elemento (EL ÚLTIMO) del listado*/

//listadoProductos.pop();

/* Método para eliminar un elemento específico (en base a su INDICE/POSICION) del listado
    .splice(posicionInicial,cantidadElementosAEliminar)
    Este método nos permite 'cortar/eliminar' en base a dos parametros, la posición inicial de corte y la cantidad de elementos a cortar, ejemplo, si tengo un listado de 10 elementos, puede eliminar de la posición 4, 5 elementos, es decir, los ultimos 5.
    Si quiero eliminar uno solo, le indico la posición inicial, y luego le indico el valor 1.

    ** Muy importante, sabiendo el indice/posición de elemento puedo borrar ese, y todos los que le siguen.
*/
//listadoProductos.splice(1, 1) -> este borra 1 elemento
//listadoProductos.splice(0, 2)
console.log(listadoProductos)





/* 

    Solicitar al usuario que ingrese nombres de productos hasta que ingrese la frase salir. dichos nombres guardarlos en un arreglo, y luego recorrer el arreglo mostrando todos sus datos/elementos.

*/

/*
let nombresProductos = [];
let productoIngresado = prompt('Ingrese el título del producto');
console.log(`Título ingresado: ${productoIngresado}`)

nombresProductos.push(productoIngresado)

while (productoIngresado != "salir") {
    productoIngresado = prompt("Ingrese el título del nuevo producto")
    nombresProductos.push(productoIngresado)
}
    
*/

/* 
    FORMAS DE RECORRER UN ARREGLO.
    For convencional -> debemos especificar a traves de la variable 'contadora' desde que indice inciar, y hasta que indice llegar, este ultimo se define a través de la propiedad .length (esta prop nos devuelve la cantidad de elementos) del array y restandole 1. Ejemplo, si el array, tiene 10 elementos, restandole 1 lleguamos al ultimo indice: 9.

    y el For of. * PENDIENTE.
*/

/*
for (let i = 0; i <= listadoProductos.length - 1; i++) {
    console.log(nombresProductos[i])
}
    */


/* EJEMPLO 2: Solicitar los precios de 5 productos, guardar cada precio en un listado propio. Luego recorrer el arreglo y mostrar el consola el total de precios. */


let listadoPrecios = [];
for (let i = 1; i <= 5; i++) {
    let precio = Number(prompt("Ingrese el precio del producto"))
    listadoPrecios.push(precio)
}

// listadoPrecios = [1000,2300,5000,1000,1500];

// RECORRER EL ARREGLO PARA ACCEDER A CADA VALOR Y ACUMULARLO EN UNA VARIABLE PARA SABER EL TOTAL.
let total = 0;
for (let i = 0; i <= listadoPrecios.length - 1; i++) {
    total = total + listadoPrecios[i]
}
    
// Ejemplo del for.
/* 
1º vuelta: 
    - i = 0. 
    - total = 0 + 1000
    - total = 1000;
2º vuelta:
    - i = 1
    - total = 1000 + 2300.
    - total = 3300;

    */
    
// Cuando termina el for, se recorrio todos los elementos del arreglo. Entonces, ya tengo acumulado todos los valores en la variable total.

console.log(`El total de precios es de: ${total}`)





/* 

Modificar elementos de un arreglo.

    - A partir del siguiente arreglo, modificar todos aquellos valores que sean iguales a "Mouse Gamer". Reemplazar el valor por 'Mouse para juegos'.

    listadoProductos = ["Pc de oficina", "Teclado Sony", "Mouse Gamer", "Pendrive 100gb", "Mouse Gamer", "Router TP-Link"]
*/

let listadoProd = ["Pc de oficina", "Teclado Sony", "Mouse Gamer", "Pendrive 100gb", "Mouse Gamer", "Router TP-Link"]

/* 
    El forof nos permite recorrer cada elemento de un listado, el bloque de código se ejecuta una vez por cada elemento.

    ** Al usar un forof unicamente tengo el dato, pero no la posición del elemento.
    for (const producto of listadoProd) {
        if(producto === "Mouse Gamer") {
            listadoProd[]
        }
    }
*/
console.log(listadoProd)

for (let i = 0; i < listadoProd.length; i++) {
    if (listadoProd[i] === "Mouse Gamer") {
        listadoProd[i] = "Mouse para juegos"
    }
}

console.log(listadoProd)



