const obtenerAlumnos = async () => {
  try {
    const response = await axios("http://localhost:3000/alumnos");
    const d = document;
    const body = d.getElementById("tablaAlumno");
    console.log(data);
  } catch (error) {
    console.error("Error al obtener los alumnos:", error);
  }
};
