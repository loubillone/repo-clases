//Array de objetos

let alumnos = [
  { nombre: "Ana", nota: 8 },
  { nombre: "Luis", nota: 5 },
  { nombre: "Maria", nota: 10 },
  { nombre: "Pedro", nota: 6 },
  { nombre: "Sofia", nota: 4 },
];

//Como acceder a los datos de un array de objetos
// console.log(alumnos[0].nombre); // Ana
// console.log(alumnos[2].nota); // 10

const mostrarAlumnos = (alumnos) => {
  alumnos.forEach((alumno) => {
    console.log(`Nombre del alumno ${alumno.nombre} - Nota: ${alumno.nota}`);
  });
};

// mostrarAlumnos(alumnos);

const alumnosAprobados = (alumnos) => {
  alumnos.forEach((alumno) => {
    if (alumno.nota >= 6) {
      console.log(`Alumno aprobado: ${alumno.nombre} - Nota: ${alumno.nota}`);
    } else if (alumno.nota < 6) {
      console.log(
        `Alumno desaprobado: ${alumno.nombre} - Nota: ${alumno.nota}`,
      );
    }
  });
};

// alumnosAprobados(alumnos);

const cantidadAprobados = (alumnos) => {
  let contador = 0;
  alumnos.forEach((alumno) => {
    if (alumno.nota >= 6) {
      contador++;
    }
  });
  console.log(`Cantidad de alumnos aprobados: ${contador}`);
};

// cantidadAprobados(alumnos);

const mejorAlumno = (alumnos) => {
  alumnos.forEach((alumno) => {
    if (alumno.nota === 10) {
      console.log(`Mejor alumno: ${alumno.nombre} - Nota: ${alumno.nota}`);
    }
  });
};

mejorAlumno(alumnos);
