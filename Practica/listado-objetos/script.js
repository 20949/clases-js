/* 

    1. Apartir de un listado de 6 productos represetandos por objetos, mostrar en consola un mensaje de sus datos.

    2. Dar la posibilidad al usuario que pueda seleccionar un producto (en base a su ID) para comprar, una vez seleccionado solicitar la cantidad de producto a comprar. Verificar que haya unidades disponbiles, e informar si se puede realizar la compra o no. 
    
    3. Agregar la posibilidad de filtrar productos por categoria, permitir al usuario que ingrese una categoria, y en base a esa filtrar los productos, sino existe ningún producto con esa categoria no permiter seleccionar uno para su compra. 
    * Intentar usar un find en reemplazo del forof que usamos para buscar el producto en base al ID seleccionado.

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

const listadoFiltrado =[]

const categoriaIngresada =prompt(`Ingrese la categoria deseada`)

for(const producto of listadoProductos){
    if(producto.categoria===categoriaIngresada){
        listadoFiltrado.push(producto)
    }
}
if(listadoFiltrado.length===0){
    console.log(`No pertenece a ningun producto`)
}else{

/* 1. Mostrar listado de productos */
for (const producto of listadoFiltrado) {
    console.log(`ID: ${producto.id} - Título: ${producto.titulo} - Precio: ${producto.precio} - U. Disponibles: ${producto.stock} - Categoría: ${producto.categoria}`)
}



/* 2.A Solicitar al usuario un ID a comprar */
const idSeleccionado = prompt("Por favor ingrese el ID del producto a comprar")

// ************* FIND.

/* A partir del ID seleccionado, vamos a buscar cuales de los objetos tiene ese mismo ID.*/
let prodSeleciconado = null;
for (const producto of listadoFiltrado) {
    if (producto.id === idSeleccionado) {
        prodSeleciconado = producto
    }
}

if (prodSeleciconado === null) {
    console.log('Error: el ID ingresado es inexistente.')
} else {
    /* Si el prodSeleccionado NO es null, es porque ENCONTRE el producto. */
    const cantidad = Number(prompt('Ingrese la cantidad a comprar'));
    if (prodSeleciconado.stock >= cantidad) {
        console.log(`La compra puede sea realizada, y el total es de: ${prodSeleciconado.precio * cantidad}`)
    } else {
        console.log(`La cantidad solicitada supera al stock disponible, unidades disponibles: ${prodSeleciconado.stock}`)
    }
}
}






