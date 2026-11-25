//sumar los precios de las pinturas

let listado = [];


let pinturas = [
    {
        color: 'Blanco',
        precio: 1000,
        id : 1,
    },
    {
        color : 'rojo',
        precio:  8000,
        id :      2,
    }
]

// Acumular los precios para calcular el total.
// 1º una variable donde acumular esos valores
let total = 0;
for(const pintura of pinturas){
    total = total + pintura.precio
}


console.log(total)