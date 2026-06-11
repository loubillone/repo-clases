//OBJETOS

/* 
Un objeto tiene varios datos
*/

// const persona = {
//   nombre: "Lourdes", //todo es propiedad, nombre es la clave y Lourdes es el valor.
//   apellido: "Billone",
//   edad: 20,
//   altura: 1.75,
// };

//acceder a la propiedad del objeto
// console.log(persona.nombre);

//DESTRUCTURACIÓN ECMA6

// const cliente = persona.nombre;
// const apellidoCliente = persona.apellido;
// const alturaCliente = persona.altura;
// const edadCliente = persona.edad;
// console.log(cliente);
// console.log(apellidoCliente);
// console.log(alturaCliente);
// console.log(edadCliente);

// const { nombre, apellido, altura, edad } = persona;
// console.log(nombre);
// console.log(apellido);
// console.log(altura);
// console.log(edad);

//OBJETO LITERAL

// const nombreProducto = "Monitor Dell";
// const precioProducto = 200;

// //No hace falta la clave nombre o precio
// const producto = {
//   //   nombre: nombreProducto,
//   //   precio: precioProducto,
//   nombreProducto,
//   precioProducto,
// };

// console.log(producto);
// console.table(producto);

//OBJETO CON OBJETOS

// const producto = {
//   nombre: laptop,
// }; VER ESTO NO SALIÓ

// const persona = {
//   nombre: "Lourdes",
//   apellido: "Billone",
//   edad: 38,
//   direccion: {
//     calle: "San Lorenzo",
//     numero: 210,
//     localidad: "San Miguel de Tucumán",
//   },
//   contacto: {
//     email: "lou@gmail.com",
//     telefono: 3815184554,
//   },
// };

//DESESTRUCTURACION VARIOS OBJETOS

// const {
//   nombre,
//   edad,
//   direccion: { calle, numero },
// } = persona;
// // const { nombre: nombreProducto } = producto;
// console.log(calle);
// console.log(numero);

// nombre = "Juan";
// console.log(nombre);

// let nombreCliente = persona.nombre;
// nombreCliente = "Pedro";
// console.log(nombreCliente);

const persona = {
  nombre: "Ismael",
  apellido: "Chavez",
  edad: 23,
};

let nombreCliente = (persona.nombre = "Juan");
console.log(nombreCliente);

//Método para que no se pueda cambiar el valor de una variable
// Object.freeze(persona);

delete persona.nombre;
console.log(persona);
