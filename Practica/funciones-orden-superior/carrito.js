/* 

    - Emular un carrito de compra: 

    1. Mostrar el listado de productos, y solicitar al usuario que ingrese el ID del producto que quiere comprar.
    2. Solicitar la cantidad a comprar, y verificar el stock del producto.
    3. Agregar ese producto al carrito. 
    4. Permitir finalizar compra cuando el cliente escriba la palabra 'salir' al momento en que se solicita el ID del producto a compprar. 
    5. Mostrar en pantalla, el resumen de compra. Es decir, los productos, y sus detalles, titulo, precio, cantidad a comprar, subtotal. y total de compra. En el resumen de comprar mostrar los precios de los productos sin IVA (suponiendo que el precio base ya tiene el IVA incluido).
    

*/

import { listadoProductos } from './data.js'


console.log(listadoProductos)

// 1. Genero el listado de producto a mostar en formato STRING.
let listadoAMostrar = "";
for (const elemento of listadoProductos) {
    listadoAMostrar = listadoAMostrar + `\n ID: ${elemento.id} - Título: ${elemento.titulo} - Precio: ${elemento.precio} - Categoría: ${elemento.categoria} - Stock: ${elemento.stock}`
}

let carrito = [];

let idSeleccionado = "";
// 2. Implemento un while para permitir al usuario elegir tantos productos como necesite, hasta que ingrese la palabra salir.
while (idSeleccionado != "salir") {
    idSeleccionado = prompt('Ingrese el ID del producto a comprar: ' + listadoAMostrar);
    if (idSeleccionado === null || idSeleccionado.toLowerCase() === 'salir') {
        break;
    }

    // Realizar el mismo proceso que ya hemos hecho: buscar el producto, verificar que exista, solicitar cantidad, verifica stock. pero en este caso lo vamos a hacer con las funciones de orden superior.

    // Verifico si existe ese producto
    const productoSeleccionado = listadoProductos.find((prod) => { return prod.id === idSeleccionado })

    if (productoSeleccionado === undefined) {
        alert("Error: el ID ingresado no existe en nuestro listado")
    } else {
        // Encontre el producto
        const cantidadIngresada = Number(prompt('Ingrese la cantidad a comprar'))
        // verifico la cantidad respecto al stock del prod.
        if (productoSeleccionado.stock >= cantidadIngresada) {
            // puede comprar
            // Vamos a guardar el producto que se quiere comprar.
            // Al guardar el producto en el carrito, debemos extraer algunas de las propiedades del producto 'original' y además agregarle nuevas propiedades (cantidad y subtotal)
            const productoCarrito = {
                id: productoSeleccionado.id,
                titulo: productoSeleccionado.titulo,
                precio: productoSeleccionado.precio,
                cantidad: cantidadIngresada,
                subtotal: productoSeleccionado.precio * cantidadIngresada
            }

            /* Buscar la forma de que si un producto ya existe en el carrito, modificar su cantidad y subtotal. NO DUPLICAR EL MISMO PRODUCTO.*/
            const indiceProdCarrito = carrito.findIndex((prod) => { return prod.id === productoSeleccionado.id })
            if (indiceProdCarrito !== -1) {
                // Existe el producto en el carrito. En este caso debe modificar el producto existente. Modifico tanto la cantidad como el subtotal.
                carrito[indiceProdCarrito].cantidad += cantidadIngresada;
                carrito[indiceProdCarrito].subtotal += cantidadIngresada * productoSeleccionado.precio
            } else {
                // el producto no está en el carrito
                carrito.push(productoCarrito);
            }

            alert('Producto agregado al carrito')
            console.log(carrito)
        } else {
            // supera el stock
            alert('Error: La cantidad ingresada supera el stock disponible')
        }
    }

}

/* 
    Una vez que el cliente tipea la palabra salir, suponemos que termino de completar su carrito. Ahora debemos realizar el proceso de finalización y resumen de su compra. 
    Primero calculamos el total de compra, luego aplicamos el precio diferencial sin IVA, y por ultimo el resumen de toda la compra (que compro, a que precio, que cantidad, etc..)
*/

// calcular total de compra

let total = 0;
for (const prod of carrito) {
    total += prod.subtotal;
}
// Agregar una nueva prop a cada objeto que contenga el precio sin IVA.

const carritoFinal = carrito.map((prod) => {
    // codigo para transformar el elemento que se está recorriendo
    // 1000 -> 1210. -> 1210
    // 121 -> 1210
    // 100 -> X
    const precioSinIVA = (100 * prod.precio) / 121;
    // retorno todos los datos del producto + la nueva prop que es el precio sin IVA.
    return {
        ...prod, // SPREAD -> Desparrama / vuelca todas las propiedades de ese objeto.
        precioSinIVA // JS cuando le coloco directamente el nombre de la variable/constante dentro del objeto, automaticamente crea una nueva prop con ese nombre de variable, y le asigna el valor de esta.
    }
})

// Resumen de compra en un alert


let resumenString = "RESUMEN DE COMPRA:\n"
for (const prod of carritoFinal) {
    resumenString += `\n Producto: ${prod.titulo} - Precio: ${prod.precio} / Precio sin IVA: ${prod.precioSinIVA} - Cantidad: ${prod.cantidad} - Subtotal ${prod.subtotal}`
}

alert(resumenString + `\n\n TOTAL DE COMPRA: ${total}`)


/* 

const productosDisponibles = listadoProductos.filter((producto) => producto.stock > 0);

const listadoAMostrar = productosDisponibles
    .map((producto) => `id: ${producto.id} - ${producto.titulo} ($${producto.precio})  | stock: ${producto.stock}`)

while (opcion != 'salir') {
    let opcion = prompt(`ingrese el id del producto que desea comprar (o escriba 'salir' para finalizar) ${listadoAMostrar}`)

    if (opcion === null || opcion.toLowerCase() === 'salir') {
        break;
    }

    const indiceProducto = listadoProductos.findIndex((prod) => prod.id === idIngresado);

    if (indiceProducto === -1) {
        console.log(`El id ingresado no corresponde a ningun producto`);
    } else {
        const productoEncontrado = listadoProductos[indiceProducto];
        const cantidad = Number(prompt(`ingrese la cantidad de ${productoEncontrado.titulo}(stock disponible:${productoEncontrado.stock})`))
    }

}
    */



/* 

EJEMPLOS DE COMO FUNCIONAN FIND Y FINDINDEX.


function buscarElemento (listado, fnVerificar){
    for (const elemento of listado) {
       if(fnVerificar(elemento)){
        return elemento
       }     
    }
}

function buscarIndice(listado, fnVerificar){
    for (let i = 0; i < listado.length; i++) {
        if(fnVerificar(listado[i])){
        return i;
       }   
    }
    return -1;

}

buscarElemento(listadoProductos, (elemento) => { return elemento.id === idSeleccionado})

const indiceEncontrado = buscarIndice(listadoProductos,  (elemento) => { return elemento.id === idSeleccionado})

if(indiceEncontrado !== -1){

}

*/