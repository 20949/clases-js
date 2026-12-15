/* 
    Funciones de orden superior: Son funciones que vienen prestablecidas por Javascript y además son aquellas funciones que reciben por parámetro otra función.
    * Todas esta funciones que vamos a mencionar se ejecutan sobre ARREGLOS.

        1. find(): busca un elemento dentro de un arreglo en base al resultado de una comparación dada en el return de la función que recibe por parámetro. Esta función nos puede devolver como resultado dos cosas: 
            1. el elemento que cumpla con la comparación dada. 
            2. undefined, cuando ninguno de los elementos del listado cumple con la comparación, se retorna undefined.
                Ejemplo:
                    listadoProductos.find((elemento) => { return elemento.categoria === categoriaIngresada})
            ** IMPORTANTE: siempre se encuentre el elemento, se devuelve unicamente ESE elemento, es decir, solo retorna un unico elemento.
    
        2. findIndex(): Es practicamente igual al funcionamiento de .find() pero lo que varia es el resultado obtenido, en caso de encontrar un elemento que cumpla con la comparación dada, esta función retorna el indice/posición del elemento, caso contrario retonra -1.
       
        3. filter(): Esta función nos permite filtrar un arreglo, básicamente, nos genera un nuevo arreglo en base a todos aquellos elementos que cumplan la comparación dada en el return. Si no encuentra ningún elemento que cumpla dicha condición, esta función retorna un arreglo vacío.

        4. map(): Nos permite recorrer todos los elementos del arreglo, y aplicarle un proceso o transformación a cada uno de ellos. Retorna un nuevo arreglo de la misma longitud. Nos sirve por ejemplo, para aplicar un IVA a los precio de nuestros productos, o agregar una nueva propiedad.

        5. some(): nos permite verificar si al menos unos de los elementos cumple con una comparación/condición dada. retorna true o false.
        6. every(): nos permite verificar si TODOS los elementos cumple con una comparación/condición dada. retorna true o false.

*/



const productoUno = {
    id: "P-123",
    titulo: "Mate Imperial",
    stock: 5,
    precio: 13000,
    categoria: "mates"
}


const productoDos = {
    id: "P-33",
    titulo: "Mate Termico",
    stock: 3,
    precio: 17000,
    categoria: "mates"
}


const productoTres = {
    id: "T-768",
    titulo: "Termo Stanley",
    stock: 7,
    precio: 87000,
    categoria: "termos"
}


const productoCuatro = {
    id: "T-987",
    titulo: "Termo Acero Inoxidable",
    stock: 4,
    precio: 63000,
    categoria: "termos"
}



const productoCinco = {
    id: "B-987",
    titulo: "Bombilla Acero Inoxidable",
    stock: 4,
    precio: 8000,
    categoria: "bombillas"
}



const productoSeis = {
    id: "B-973",
    titulo: "Bombilla de Alpaca",
    stock: 7,
    precio: 23000,
    categoria: "bombillas"
}

const listadoProductos = [productoUno, productoDos, productoTres, productoCuatro, productoCinco, productoSeis]



/* EJEMPLO de .find() 
Buscamos un elemento por su categoria.

* En el caso de querer buscar por categoría no nos sirve porque solo devuelve un unico ELEMENTO. Para ello se usa la función filter().

*/
/* 
const catIngresada = prompt('Ingrese una categoría para filtrar')
const resultadoFind = listadoProductos.find((elemento) => { return elemento.categoria === catIngresada })

console.log(`Resultado obtenido:`)
console.log(resultadoFind)
*/

/* 
    Es muy útil cuando queremos hacer una busqueda especifíca por ejemplo, buscar un elemento por su ID el cual es unico.
*/
const idIngresado = prompt('Ingrese el ID del producto a buscar')
const productoEncontrado = listadoProductos.find((elemento) => { return elemento.id === idIngresado })

if (productoEncontrado === undefined) {
    console.log('Error: el ID ingresado no es correcto')
} else {
    console.log('se encontro el producto: ')
    console.log(productoEncontrado);

}


/* Ejemplo findIndex()

    Vamos a darle al usuario la posibilidad de modificar el precio de un producto.
    Entonces, necesitamos buscar la posición dentro del arreglo, para eso le pedimos que identifique al producto a modificar, que ingrese su ID.
*/
const idModificar = prompt('Ingrese el ID del producto a MODIFICAR')

const posEncontrada = listadoProductos.findIndex((elemento) => { return elemento.id === idModificar });

if (posEncontrada === -1) {
    console.log('Error: el ID ingresado no es correcto')
} else {
    listadoProductos[posEncontrada].precio = 10000
    console.log('precio modificado')
    console.log(listadoProductos)
}


/* Ejemplo .filter() 

    Vamos a filtrar por aquellos productos que se encuentren entre un rango de precio de 0 a 10000

*/

const productosFiltrados = listadoProductos.filter((elemento) => { return elemento.precio > 0 && elemento.precio <= 5000 })

console.log('Resultado del filtro: ');
console.log(productosFiltrados)


/* Ejemplo .map()

    Apliquemos IVA al precio de cada producto del listado.


*/

const productosConIVA = listadoProductos.map((elemento) => {
    // Voy a retornar el elemento modificado.
    return {
        id: elemento.id,
        titulo: elemento.titulo,
        stock: elemento.stock,
        precio: elemento.precio * 1.21,
        categoria: elemento.categoria
    }
})

console.log('Productos con IVA:')
console.log(productosConIVA);


/* 
    Ejemplo de some() -> Verificar si existe algún producto con al categoría 'pavas'

*/
const existenPavas = listadoProductos.some((elemento) => { return elemento.categoria === "pavas" })
console.log(`Exísten pavas en listado: ${existenPavas}`)

/* 
    Ejemplo de every() -> Verificar si todos los productos tienen stock disponible.

*/
const todosConStock = listadoProductos.every((elemento) => { return elemento.stock > 0 })
console.log(`Todos los prouctos tienen stock:  ${todosConStock}`)
