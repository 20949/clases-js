/* 

    - Emular un carrito de compra: 

    1. Mostrar el listado de productos, y solicitar al usuario que ingrese el ID del producto que quiere comprar.
    2. Solicitar la cantidad a comprar, y verificar el stock del producto.
    3. Agregar ese producto al carrito. 
    4. Permitir finalizar compra cuando el cliente escriba la palabra 'salir' al momento en que se solicita el ID del producto a compprar. 
    5. Mostrar en pantalla, el resumen de compra. Es decir, los productos, y sus detalles, titulo, precio, cantidad a comprar, subtotal. y total de compra.

*/

import { listadoProductos } from './data.js'


console.log(listadoProductos)

// 1. Genero el listado de producto a mostar en formato STRING.
let listadoAMostrar = "";
for (const elemento of listadoProductos) {
    listadoAMostrar = listadoAMostrar + `\n ID: ${elemento.id} - Título: ${elemento.titulo} - Precio: ${elemento.precio} - Categoría: ${elemento.categoria} - Stock: ${elemento.stock}`
}

let idSeleccionado = "";
// 2. Implemento un while para permitir al usuario elegir tantos productos como necesite, hasta que ingrese la palabra salir.
while (idSeleccionado != "salir") {
    idSeleccionado = prompt('Ingrese el ID del producto a comprar: ' + listadoAMostrar);

    // Realizar el mismo proceso que ya hemos hecho: buscar el producto, verificar que exista, solicitar cantidad, verifica stock. pero en este caso lo vamos a hacer con las funciones de orden superior.
}

const productosDisponibles = listadoProductos.filter((producto) => producto.stock > 0);

const listadoAMostrar = productosDisponibles
    .map((producto) => `id: ${producto.id} - ${producto.titulo} ($${producto.precio})  | stock: ${producto.stock}`)

    while (opcion !='salir') {
        opcion = prompt (
            `ingrese el id del producto que desea comprar (o escriba 'salir' para finalizar )`)
            if(opcion ===null || opcion.toLowerCase()=== 'salir') {
                breck;
            }

            const indiceProducto =listadoProductos.findIndex((prod) => prod.id === idIngresado);

                if(indiceProducto === -1) {
                    console.log(`El id ingresado no corresponde a ningun producto`);

                }

                const productoEncontrado = listadoProductos[indiceProducto];
                const cantidad =Number(prompt(`ingrese la cantidad de ${productoEncontrado.titulo}(stock disponible:${productoEncontrado.stock})`))
        )
    }
