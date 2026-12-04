/* 
    Solicitar al usuario que ingrese un email y una password, y verificar dichos datos con nuestro listado de usuarios. Si corresponde a alguno de nuestros usuarios, informar que el ingreso fue exitoso, caso contrario informar que las credenciales son incorrectas.
*/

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


const emailIngresado = prompt('Ingrese su email');
const passwordIngresado = prompt('Ingrese su password');

let usuarioLogueado = null;
for (const usuario of listadoUsuarios) {
    if (emailIngresado === usuario.email && passwordIngresado === usuario.password) {
        usuarioLogueado = usuario
    }
}

if (usuarioLogueado === null) {
    console.log('Las credenciales ingresadas son incorrectas')
} else {
    console.log(`Ingreso exitoso, bienvenido: ${usuarioLogueado.nombre}`)
}