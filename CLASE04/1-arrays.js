//Array de objetos

// let alumnos = [
//   { nombre: "María", nota: 10 },
//   { nombre: "Ana", nota: 8 },
//   { nombre: "Juan", nota: 7 },
//   { nombre: "Pedro", nota: 5 },
//   { nombre: "Paula", nota: 2 },
// ];

//Acceder a un elemento o dato de un array de objetos

// console.log(alumnos[0].nombre);

// const mostrarAlumnos = (alumnos) => {
//   alumnos.forEach(function (alumno) {
//     // console.log(
//     //   "Nombre del alumno " + alumno.nombre + " " + "Nota: " + alumno.nota,
//     // );

//     //Template string ${}
//     // console.log(`Nombre: ${alumno.nombre} - Nota: ${alumno.nota}`);

//     if (alumno.nota >= 6) {
//       console.log(`Alumno aprobado: ${alumno.nombre} - Nota: ${alumno.nota}`);
//     } else {
//       console.log(
//         `Alumno desaprobado: ${alumno.nombre} - Nota: ${alumno.nota}`,
//       );
//     }
//   });
// };

// mostrarAlumnos(alumnos);

// const cantidadAlumnosAprobados = (alumnos) => {
//   let contador = 0;
//   alumnos.forEach(function (alumno) {
//     if (alumno.nota >= 6) {
//       contador++;
//     }
//     return contador;
//   });
// };

// console.log(cantidadAlumnosAprobados(alumnos));

// const mejorAlumno = (alumnos) => {
//   alumnos.forEach(function (alumno) {
//     if (alumno.nota === 10) {
//       console.log(`Mejor alumno: ${alumno.nombre} - Nota: ${alumno.nota}`);
//     }
//   });
// };

// mejorAlumno(alumnos);
