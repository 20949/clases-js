
const productoUno = {
    id: "ASD-123",
    titulo: "Mate Imperial",
    precio: 10000,
    categoria: "mates",
    stock: 5
}


const productoDos = {
    id: "FF-32",
    titulo: "Termo Stanley",
    precio: 70000,
    categoria: "Termos",
    stock: 4
}

const productoTres = {
    id: "AA-12",
    titulo: "Bombilla Acero",
    precio: 4000,
    categoria: "bombillas",
    stock: 4
}

// LISTADO DE OBJETOS.
const listadoProductos = [productoUno, productoDos, productoTres];


// Arrows functions: Son funciones anonimas que se asignan en una constante, también se pueden pasar como parámetros de funciones

const mostrarDatos = (id, titulo, categoria, stock) => {
    console.log(`ID: ${id} - Título: ${titulo} - Categoría: ${categoria} - Stock: ${stock}`)
}


// mostrarDatos(productoUno.id, productoUno.titulo, productoUno.categoria, productoUno.stock)
// mostrarDatos(productoDos.id, productoDos.titulo, productoDos.categoria, productoDos.stock)
// mostrarDatos(productoTres.id, productoTres.titulo, productoTres.categoria, productoTres.stock)

for (const producto of listadoProductos) {
    mostrarDatos(producto.id, producto.titulo, producto.categoria, producto.stock)
}



