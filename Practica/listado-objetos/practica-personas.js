/* 

- Generar 6 objetos que representen los datos de personas: Nombre completo, email, password, telefono, aceptaInvitacion (este ultimo dato es un booleano que representa si la persona acepta invitaciones de otros usuarios para interactuar).

- Mostrar en consola el listado con los datos no sensibles de cada uno de los usuario. Darle un formato personalizable. 

- Dar la posibilidad al usuario que pueda seleccionar a otro usuario diferente para interactuar. Es decir, por ejemplo, solicitar al usuario que ingrese el email de la persona con la que quiere interactuar. Validar que el email exista y corresponda a un usuario dentro del listado. 

- Verificar si el usuario solicitado acepta o no invitaciones de interacción.

*/


// Generar objetos y almacenarlos en un listado

const listadoUsuarios = [
    {
        id: "US-123",
        nombre: "Juan Perez",
        email: "juan@gmail.com",
        password: "123456",
        aceptaInvitacion: true
    },
    {
        id: "US-234",
        nombre: "Maria Rodriguez",
        email: "maria@gmail.com",
        password: "123123",
        aceptaInvitacion: false
    },

    {
        id: "US-312",
        nombre: "Gabriel Martinez",
        email: "gabi@gmail.com",
        password: "123123",
        aceptaInvitacion: true
    },
    {
        id: "US-113",
        nombre: "Rodrigo Roseti",
        email: "rodri@gmail.com",
        password: "123123",
        aceptaInvitacion: false
    },

    {
        id: "US-340",
        nombre: "Josefina Gonzalez",
        email: "josefina@gmail.com",
        password: "123123",
        aceptaInvitacion: true
    },
    {
        id: "US-278",
        nombre: "Pablo Perez",
        email: "pablo@gmail.com",
        password: "123123",
        aceptaInvitacion: false
    },

]
// Recorrer el arreglo y mostrar los datos de cada usuario.
for (const usuario of listadoUsuarios) {
    console.log(`ID: ${usuario.id} - Nombre: ${usuario.nombre} - Email: ${usuario.email} - Acepta Interacción: ${usuario.aceptaInvitacion}`);
}

// Solicitar al usuario que ingrese el email del usuario con el cual quiere interactuar
const emailSolicitado = prompt('Por favor ingrese el email del usuario con el cual quiere interactuar')

// Recorrer el listado y buscar el usuario solicitado en base al email ingresado.
let usuarioEncontrado = null;
for (const usuario of listadoUsuarios) {
    if (usuario.email === emailSolicitado) {
        usuarioEncontrado = usuario;
    }
}

// Verificar si el usuario fue encontrado o no.
if (usuarioEncontrado === null) {
    console.log('Error: El email ingresado no corresponde a un usuario registrado.')
} else {
    // Una vez contrado el usuario solicitado, verificar si acepta interacciones (aceptaInvitacion)

    if (usuarioEncontrado.aceptaInvitacion === true) {
        console.log(`Hemos notificado a ${usuarioEncontrado.nombre} que quieres interactuar con el`)
    } else {
        console.log('El usuario solicitado no acepta interacciones.')
    }
}