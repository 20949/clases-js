/* 

    Desarrollar las propiedades necesarias para representar a una persona, dentro de una estructura de Objeto. 
    - Ej: nombre, profesion, edad, etc..

    Desarrollar las funciones que creas necesarias, pero al menos, una función para mostrar en consola un mensaje personalizado con los datos de esa persona, su nombre, edad, etc.. 
    Además de una función que en base a su edad indique si pertenece a la categoria, juvenil (de 0 a 18 años), Adulto (de 19 a 60), y Veterano (60+), mostrar dichos datos en consola.

    * Crear al menos dos objetos.

    - Opcional: Se puede ser solo con dos objetos, sin necesidad de usar un array. En caso de querer usar un array se puede, y se debe recorrer dicho array con un iterador (forof, o for.)

*/

const persona1 = {

    nombre: 'Roberto',
    edad: 30,
    direccion: 'Los Cardos 298',
    email: 'Roberto@gmail.com',
    profecion: 'Programador'
};

const persona2 = {

    nombre: 'Rocio',
    edad: 40,
    direccion: 'Los Zorzalez 982',
    mail: 'Rocio@gmail.com',
    profecion: 'administrativa',
}


function categoriaVerificar(edad) {
    if (edad >= 0 && edad <= 18) {
        return 'Juvenil';
    }
    else if (edad >= 19 && edad <= 60) {
        return 'Adulto';
    }
    else if (edad > 60) {
        return 'Veterano';
    } else {
        return 'Edad no valida';
    }
}

/* 
En esta función mostrarDescripcion(parametros)
se recibe por parámetro un OBJETO -> ese objeto que nos pasan de afuera, se almacena en el parametro llamado 'persona'
*/
function mostrarDescripcion(persona) {
    const categoria = categoriaVerificar(persona.edad);

    console.log(`Hola mi Nombre es=${persona.nombre},Te cuento mi Edad${persona.edad}Mi Profecion es=${persona.profecion} y soy de categoria ${categoria}`);
}

mostrarDescripcion(persona1);
mostrarDescripcion(persona2);

// Ejemplo de parámetro erroneo.
mostrarDescripcion({
    nombre: "Juan Pedro",
    direccion: "Av. San martin 123",
    edad: 32
})

