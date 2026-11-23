/* 

    BUCLE WHILE: Es una estructura repetitiva como el for, pero a diferencia de este es que podemos limitar la ejecución de su bloque de código basandonos en una condición cualitativa, en lugar de una cuantitativa.

    Traducción coloquial: el bloque se ejecuta mientras la condición analizada de como resultado TRUE, cuando la condición resulte FALSE el bloque TERMINA. 

    * Muy importante, hacer variar la variable/dato que se analiza en la condición. Sino se produco una loop/ciclo infinito.

*/

/* 
    Solicitar al usuario diferentes nombres de productos, hasta que ingrese la frase 'salir'
*/

/* 

let productoIngresado = prompt('Ingrese el título del producto');
console.log(`Título ingresado: ${productoIngresado}`)

while (productoIngresado != "salir") {
    productoIngresado = prompt("Ingrese el título del nuevo producto")
    console.log(`Título ingresado: ${productoIngresado}`)
}

*/

/*

    Solicitar al usuario su email y contraseña, verificar que estas credenciales sean correctos, pero como máximo dar 3 posibilidades de ingreso de los datos, una vez sobrepasadas esas posibilidades terminar el programa.

    credenciales a verificar: 
    email: "juan@gmail.com"
    password: "123123"

*/

let emailIngresado = prompt('Ingrese su email')
let passwordIngresada = prompt('Ingrese su password')
let contadorIntentos = 1;
let success = false;

while (success === false && contadorIntentos < 4) {

    console.log('Credenciales incorrectas, vuelva a intentarlo.')
    emailIngresado = prompt('Ingrese nuevamente su email')
    passwordIngresada = prompt('Ingrese nuevamente su password')
    if (emailIngresado === "juan@gmail.com" && passwordIngresada === "123123") {
        success = true;
    }
    contadorIntentos++;
}

// Informar al usuario si se logueo correctamente o si sobrepaso los intentos permitidos sin ingresar correctamente los datos.

if(success === true){
    console.log('Usuario logueado correctamente')
}else{
    console.log('Ha superado los intentos disponibles.')
}





