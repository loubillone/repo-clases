// Declará nombre con let y edad con const
// Luego mostralos en consola

// let nombre = "Lucas";
// const edad = 25;
// console.log(`Nombre: ${nombre}`);
// console.log(`Edad: ${edad}`);

// let texto = " Hola ";
// let numero = 42;
// let booleano = true;
// let nada;
// Mostrá el typeof de cada una

// console.log(`Tipo de texto: ${typeof texto}`);
// console.log(`Tipo de numero: ${typeof numero}`);
// console.log(`Tipo de booleano: ${typeof booleano}`);
// console.log(`Tipo de nada: ${typeof nada}`);

// const nombre = "Ana ";
// const edad = 30;

// Construí el mensaje usando ‘template strings ‘Hola, me llamo Ana y tengo 30 años.

// console.log(`Hola, me llamo ${nombre}y tengo ${edad} años.`);

// Creá el objeto usuario y mostrá el mensaje

// const usuario = {
//   nombre: "Maria",
//   apellido: "Perez",
//   ciudad: "Corboba",
// };

// console.log(
//   `Hola, me llamo ${usuario.nombre} ${usuario.apellido} y vivo en ${usuario.ciudad}.`,
// );

// Usá destructuring para extraer las propiedades

// const producto = {
//   nombre: "Notebook",
//   precio: 850000,
//   categoria: "tecnología",
// };

// const { nombre, precio, categoria } = producto;
// console.log(`Producto: ${nombre}, Precio: ${precio}, Categoría: ${categoria}`);

// Complet á con un if / else

// let edad = 15;

// if (edad >= 20) {
//   console.log("Sos mayor de edad");
// } else {
//   console.log("Sos menor de edad");
// }

// Recorré el array con for ... of

// const frutas = ["manzana", "banana", "naranja", "pera"];

// for (const fruta of frutas) {
//   console.log(fruta);
// }

// Usá .map () para crear un nuevo array con cada número x 2
// const numeros = [2, 4, 6, 8, 10];

// const numerosMultiplicados = numeros.map((numero) => numero * 2);
// console.log(numerosMultiplicados);

// Usá . filter () para quedarte con los mayores de 18

// const personas = [
//   { nombre: "Ana", edad: 22 },
//   { nombre: "Pedro", edad: 35 },
//   { nombre: "Luis", edad: 15 },
//   { nombre: "Sofia", edad: 12 },
//   { nombre: "Martin", edad: 52 },
// ];

// const mayorEdad = personas.filter((persona) => persona.edad >= 18);
// console.log(mayorEdad);

// Recorré el carrito , mostrá cada línea y el total final

// const productos = [
//   { nombre: "Remera", precio: 5000, cantidad: 2 },
//   { nombre: "Pantalón", precio: 15000, cantidad: 1 },
//   { nombre: "Zapatillas", precio: 30000, cantidad: 1 },
// ];

// let total = 0;

// productos.forEach(({ nombre, precio, cantidad }) => {
//   const subtotal = precio * cantidad;
//   total += subtotal;
//   console.log(`${nombre} x ${cantidad} = $${subtotal}`);
// });

// console.log("------------------------------");
// console.log(`Total a pagar: $${total}`);

// 1. Filtrá aprobados ( nota >= 6)
// 2. Sacá solo los nombres con map
// 3. Calculá la cantidad de desaprobados

const alumnos = [
  { nombre: "Ana", nota: 8 },
  { nombre: "Luis", nota: 4 },
  { nombre: "Pedro", nota: 6 },
  { nombre: "Marta", nota: 3 },
  { nombre: "Sofía", nota: 9 },
];

const [{ nombre, nota }] = alumnos;

const filtroAprobados = alumnos.filter((alumno) => {
  if (alumno.nota >= 6) {
    return alumno;
  }
});
