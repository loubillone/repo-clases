//JSON (JavaScript Object Notation)

// const alumnos = {
//   nombre: "Ismael",
//   apellido: "García",
//   legajo: 12345,
// };

// console.log(alumnos);

// console.log(JSON.stringify(alumnos)); //Convierte un objeto a una cadena JSON

// let mensaje1 = "Inicio";
// let mensaje2 = "Soy el mensaje del medio";
// let mensaje3 = "Fin";

// setTimeout(() => {
//   mensaje2 = "Soy el mensaje del medio, pero modificado";
//   console.log(mensaje2);
// }, 2000);

// console.log(mensaje1);
// console.log(mensaje2);
// console.log(mensaje3);

//Promesas

// const obtenerDatos = () => {
//   const respuesta = fetch("http://127.0.0.1:5500/CLASE07/alumnos.json")
//     .then((res) => res.json())
//     .then((data) => console.log(data));
// };

// obtenerDatos();

//MEJOR OPCION ASYNC AWAIT

const mensaje = "Hola mundo";

const obtenerDatosAsincronicos = async () => {
  try {
    const respuesta = await fetch("http://127.0.0.1:5500/CLASE07/alumnos.json");
    const data = await respuesta.json();
    console.log(data);
  } catch (error) {
    console.error("Error al obtener los datos:", error);
  }
};

obtenerDatosAsincronicos();
console.log(mensaje); //ESTO SE EJECUTA ANTES QUE LA FUNCION ASINCRONICA
