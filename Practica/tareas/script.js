
/*
sumar los precios de las pinturas
Acumular los precios para calcular el total.
cuantas pinturas valen mas de $3000
guardar el listado de las pinturas,(colores) disponibles
*/
let listado = [] 

let pinturas = [

    {
        color: 'blanco',
        precio: 1000,
        id : 1,
    },
    {
        color : 'rojo',
        precio:  6000,
        id: 2,
    },
    {
        color:'azul',
        precio:8000,
        id: 3
    }
];



total = 0;
let cantidadCaras = 0;

for(const pintura of pinturas){
    total = total + pintura.precio

    if (pintura.precio >3000) {
        listado.push(pintura.color)
    }
}


console.log('total');
console.log('colores disponibles:listado');
console.log('total de pinturas : total');
console.log(`cantidad con precio mayor a 3000 : ${listado.length}`);
console.log(listado)