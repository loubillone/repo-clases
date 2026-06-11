const tabla = document.getElementById("tabla");

const obtenerDatos = async () => {
  try {
    const respuesta = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!respuesta.ok) {
      console.log("Error al obtener los datos");
    } else {
      const datos = await respuesta.json();
      //   console.log(datos);
      //   console.log("Nombre del primer usuario:", datos[0].name);
      datos.forEach((dato) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
        <td>${dato.name}</td>
        <td>${dato.email}</td>
        `;
        tabla.appendChild(tr);
      });
    }
  } catch (error) {
    console.log("Error al obtener los datos:", error);
  }
};

obtenerDatos();
