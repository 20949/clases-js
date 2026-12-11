/*

    - Desarrollar 6 objetos que representan los datos de diferentes pinturas: id, color, precio, stock, tipo (exterior o interior)

    - Mostrar el listado de pinturas en consola para que el cliente puede seleccionar una por su ID.

    - Solicitar al usuario que ingrese el ID de la pintura a comprar, verificar que esta exista en el listado, si existe pedirle al usuario la cantidad a comprar, y verificar dicha cantidad con el stock. Si pasa todas las verificaciones, mostrar en consola los datos de la pintura encontrada (color, precio, y el tipo), y además mostrar el total de compra (precio * cantidad).


*/

const listadoPinturas = [
    {
        id: '100-1',
        color: 'blanco',
        precio: 10000,
        stock: 5,
        tipo: 'exterior'
    },
    {
        id: '200-1',
        color: 'rojo',
        precio: 18000,
        stock: 10,
        tipo: 'exterior'
    },
    {
        id: '300-1',
        color: 'azul',
        precio: 25000,
        stock: 13,
        tipo: 'interior'
    },
    {
        id: '400-1',
        color: 'negro',
        precio: 33000,
        stock: 23,
        tipo: 'exterior',
    },
    {
        id: '500-1',
        color: 'marron',
        precio: 31000,
        stock: 22,
        tipo: 'interior',
    },
    {
        id: '600-1',
        color: 'amarillo',
        precio: 24000,
        stock: 10,
        tipo: 'interior',
    }
]


let listadoFiltrado = []; // ACÁ VAMOS A GUARDAR LAS PINTURAS FILTRADAS, ES DECIR, LAS DE EXTERIOR, LA DE INTERIOR O EL LISTADO COMPLETO, SEGÚN CORRESPONDA
// Filtro para tipos
const tipoSeleccionado = prompt('Ingrese tipo de pintura(interior,exterior o ambas)')
// filtro para precios.
const precioMax = prompt('Seleccione el precio máximo')

if (tipoSeleccionado === 'ambas') {


    for (const elemento of listadoPinturas) {
        if (elemento.precio <= precioMax) {
            listadoFiltrado.push(elemento)
        }
    }
}
else {
    for (const elemento of listadoPinturas) {
        if (elemento.tipo === tipoSeleccionado && elemento.precio <= precioMax) {
            listadoFiltrado.push(elemento)
        }
    }
}




if (listadoFiltrado.length === 0) {
    console.log(`ERROR, el tipo de filtro aplicado no existe.`)
} else {

    for (const elemento of listadoFiltrado) {
        console.log(`ID: ${elemento.id} - Color: ${elemento.color} - Precio: ${elemento.precio} - Stock: ${elemento.stock} - Tipo: ${elemento.tipo}`)
    }

    const idIngresado = prompt('ingrese numero de id');
    // buscar en el listado aquel  elemento que tenga ese ID.
    // find recorre el arreglo buscando en base al resultado de la comparación del return, y devuelve   el objeto encontrado, o si no lo encuentra devuelve undefined.
    const elementoEncontrado = listadoFiltrado.find((elemento) => {
        return elemento.id === idIngresado;
    })

    /* 
    let elementoEncontrado = null;
    for (const elemento of listadoFiltrado) {
        if (elemento.id === idIngresado) {
            elementoEncontrado = elemento;
        }
    }*/

    if (elementoEncontrado === null) {
        console.log('el id ingresado no existe');
    } else {
        const cantidad = Number(prompt('ingrese la cantidad a comprar'));
        if (elementoEncontrado.stock >= cantidad) {
            console.log(`la compra puede ser realizada , el total es ${elementoEncontrado.precio * cantidad}`);
        } else {
            console.log(`la cantidad solicitada supera el stock (${elementoEncontrado.stock}`);
        }
    }
}





