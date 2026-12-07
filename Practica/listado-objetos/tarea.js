/*

    - Desarrollar 6 objetos que representan los datos de diferentes pinturas: id, color, precio, stock, tipo (exterior o interior)

    - Mostrar el listado de pinturas en consola para que el cliente puede seleccionar una por su ID.

    - Solicitar al usuario que ingrese el ID de la pintura a comprar, verificar que esta exista en el listado, si existe pedirle al usuario la cantidad a comprar, y verificar dicha cantidad con el stock. Si pasa todas las verificaciones, mostrar en consola los datos de la pintura encontrada (color, precio, y el tipo), y además mostrar el total de compra (precio * cantidad).


*/

const listadoPinturas =[
    {
        id  :  '100-1' ,
        color :'blanco',
        precio : 10000,
        stock : 5,
        tipo: 'exterior'
    },
    {
        id :  '200-1' ,
        color : 'rojo' ,
        precio : 18000,
        stock : 10,
        tipo : 'exterior'
    },
    {
        id : '300-1',
        color : 'azul',
        precio : 25000,
        stock : 13,
        tipo : 'interior'
    },
    {
        id : '400-1',
        color : 'negro',
        precio : 33000,
        stock : 23,
        tipo : 'exterior',
    },
    {
        id : '500-1',
        color : 'marron',
        precio : 31000,
        stock : 22,
        tipo : 'interior' ,
    },
    {
        id : '600-1',
        color : 'amarillo',
        precio : 24000,
        stock : 10,
        tipo : 'interior',
    }
]



const tipoSeleccionado = prompt('Ingrese tipo de pintura(interior,exterior o ambas)')

for(const elemento of listadoPinturas) {
    if(tipoSeleccionado==='ambas'){
      console.log(`identificacion = ${elemento.id}-color: ${elemento.color}- el precio de tu pintura es ${elemento.precio}- stock disponible${elemento.stock}-uso de pintura${elemento.tipo}`)
    }

    else if(elemento.tipo === tipoSeleccionado){
        console.log(`identificacion = ${elemento.id}-color: ${elemento.color}- el precio de tu pintura es ${elemento.precio}- stock disponible${elemento.stock}-uso de pintura${elemento.tipo}`)
    }
}

const idIngresado = prompt('ingrese numero de id');
let pinturaSeleccionada = null;

for(const elemento of listadoPinturas){
    if(elemento.id === idIngresado){
        pinturaSeleccionada = elemento;
    }
}

if(pinturaSeleccionada === null){

console.log('el id ingresado no existe');
}else{
    const cantidad = Number (prompt('ingrese la cantidad a comprar'));
    if(pinturaSeleccionada.stock >= cantidad){
        console.log(`la compra puede ser realizada , el total es ${pinturaSeleccionada.precio * cantidad}`);
}else{
    console.log(`la cantidad solicitada supera el stock (${pinturaSeleccionada.stock}`);
    }
}



