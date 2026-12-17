/* 

    DOM: DOCUMENT OBJECT MODEL -> MODELO DE OBJETOS DEL DOCUMENTO.
    Como su nombre lo indica, javascript va a tomar el documento y modelarlo como si fuesen objetos. Es decir, por ejemplo, cada elemento y etiqueta del documento pasa a ser un objeto el cual tiene PROPIEDADES y MÉTODOS(FUNCIONES)

    - Estos objetos también se denominan nodos, y forman parte de un arbol de nodos, el cual están ordenados jerarquicamente. 

*/

import { listadoProductos } from "./data.js";


/* Cómo interactuamos desde Javascript con los nodos/objetos del documento ? 
 Para ello utilizamos un selector de elementos, desde JS.

 1º opcion: seleccionar a través del nombre de la etiqueta. ->  document.getElementsByTagName('nombreEtiqueta') -> Devuelve un listado de objetos que formen parte de esa etiqueta.

 2º opcion: seleccionar por clase HTML. -> document.getElementsByClassName('claseSeleccionada') -> Retorna un listado con aquellos elementos que posean la clase indicada/seleccionada.

 3º opcion: seleccionar por ID HTML. -> document.getElementById("tituloSecundario"); -> SIEMPRE retorna un unico elemento/objeto.

 Para poder seleccionar un elemento del documento, siempre se debe llamar al objeto document.
 */


const titulares = document.getElementsByTagName('h1')

console.log(titulares)


// Seleccionamos todos los parrafos que tengan la clase 'parrafos'
const listadoParrafos = document.getElementsByClassName('parrafos')

console.log(listadoParrafos)

// Seleccionar un UNICO elemento por ID.
const subtitulo = document.getElementById("tituloSecundario");
console.log(subtitulo)

// Otro método que hace practicamente lo mismo es querySelector() y querySelectorAll() -> Nos permiten seleccionar elementos usando una sintaxis similar o igual a la que usamos en CSS, es decir, para seleccionar elementos por clase, anteponemos el punto, y para seleccionar elementos por ID anteponemos #.

const tituloPrincipal = document.querySelector("#tituloPrincipal") // Retorna un UNICO Elemento
const parrafosRepetido = document.querySelectorAll('.parrafos') // retorna un LISTADO de elementos.




// Modificar los parrafos 1 y 3 para que cada uno contenga el siguiente texto correspondientemente:
// 1º -> Programando parrafo desde JavaScript
// 3º -> Práctica DOM. 
// para modificar textos podemos modificar la propiedad textContent del elemento.

listadoParrafos[0].textContent = "Programando parrafo desde JavaScript"
listadoParrafos[1].textContent = "Práctica DOM"

// Colocar un borde inferior el 2º parrafo, y además cambiar su color
// para modificar los estilos CSS de un elemento, usamos la propiedad style, y dentro de esta tenemos las diferentes propiedades CSS (border,color,background,etc..)
const parrafoDos = document.querySelector('#parrafoDos')
parrafoDos.style.color = "red";
parrafoDos.style.borderBottom = "1px solid red";


// Cómo hacemos para agregar contenido a nuestro Documento? Una de las opciones es utilizar la propiedad innerHTML.
// Vamos a agregar productos al contenedor del documento HTML

const contenedorProductos = document.querySelector('#listadoProductos');

for (const producto of listadoProductos) {

    contenedorProductos.innerHTML += `
        <div class="producto">
            <img width="100%" src="${producto.urlFoto}" alt="">
            <h3>${producto.titulo}</h3>
            <p>${producto.descripcion}</p>
            <span>$${producto.precio}</span>
            <button>Agregar al carrito</button>
        </div>
`
}


