/* 

    Objetos: Este tipo de estructura de datos, nos permiten almacenar propiedades y métodos. Se utilizan para representar objetos de la vida real, ejemplo, un auto, un departamento, un producto, etc.

    - Las propiedades: estas son aquellos datos que representan la información del objeto, ejemplo, el titulo del producto, su precio, su categoria, su ID.
    - Los métodos: son aquellas funcionalidades del objeto, sería algo asi como una función pero propia de un objeto. Por ejemplo, aplicarDescuento, agregar producto al carrito, de un auto podría la funcionalidad acelerar, de la representación de una persona como objeto de javascript, podrías tener una funciona de 'saludo'..

    Todo objeto se define implementando {}. estos objetos al igual que los arreglos, los debemos almacenar en variables, constantes, o en otros arreglos, también un objeto puede almacenar otros objetos en sus propiedades.

*/


const productoUno = {
    id: "ASD-123",
    titulo: "Mate Imperial",
    precio: 10000,
    categoria: "mates",
    stock: 5,
    // Métodos del objeto productoUno
    // Palabra clave this, hace referencia al objeto que contiene al método.
    // EJ: en este caso this => productoUno
    mostrarDatos: function () {
        console.log(`ID: ${this.id} - Título: ${this.titulo} - Categoría: ${this.categoria}`)
    },
    // Método para verificar stock. En base a X cantidad que me pasen para verificar, compararlas con el stock actual del objeto. 
    verificarStock: function (cantidad) {
        if (cantidad > this.stock) {
            return false; // el return siempre finaliza el proceso, por la tanto al función.
        }
        return true;
    },
    descontarStock: function (cantidadADescontar) {
        this.stock = this.stock - cantidadADescontar
    }
}

// Cómo accedo a los datos/propiedades de un objeto? Debo llamarlo, y seguido colocar un punto y llamar a la propiedad determinada.

console.log(productoUno.id)
console.log(productoUno.titulo)
console.log(productoUno.precio)
console.log(productoUno.categoria)

// Para modificar una propiedad, lo que tengo que hacer es llamar a esa propiedad, y asignarle un nuevo valor.

productoUno.titulo = "Mate Stanley"
console.log(productoUno.titulo)

// Métodos: son funciones PROPIAS del objeto. Solo se pueden ejecutar invocando primeramente al objeto, seguido de un punto y el nombre del método, finalizando con parentesis, como toda función.

productoUno.mostrarDatos();


// Solicitar al usuario cuantos unidades quiere comprar.
const cantidaSolicitada = Number(prompt('Por favor ingrese la cantidad a comprar'));

const hayStock = productoUno.verificarStock(cantidaSolicitada)

if (hayStock === true) {
    console.log('Hay stock disponible para su compra')
    productoUno.descontarStock(cantidaSolicitada);
    console.log(`Stock actualizado: ${productoUno.stock}`);
}
else {
    console.log('Lo sentimos pero no contamos con stock suficiente.');
}


