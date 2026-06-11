// const alumnos = {
//   nombre: "Juan",
//   apellido: "Perez",
//   legajo: "12345",
// };

// console.log(alumnos);

//EN JAVASCRIPT, EL ORDEN DE LAS INSTRUCCIONES ES IMPORTANTE, PORQUE SE EJECUTAN DE ARRIBA HACIA ABAJO

// let mensaje = "Inicio";
// let mensaje2 = "Mensaje del medio";
// let mensaje3 = "Fin";

//ASINCRONIA

// setTimeout(() => {
//   mensaje4 = "Mensaje asincrono";
//   console.log(mensaje4);
// }, 2000);

// console.log(mensaje);
// console.log(mensaje2);
// console.log(mensaje3);

// const obtenerDatos = () => {
//   // Asegúrate de que la ruta apunte a un archivo .json real
//   fetch("http://127.0.0.1:5500/JSON/alumnos.json")
//     .then((res) => res.json())
//     .then((datos) => console.log(datos))
//     .catch((error) => console.error("Error al procesar la petición:", error));
// };

// obtenerDatos();

//LO QUE SE USA AHORA DE HACER PETICIONES A SERVIDORES, ES ASINCRONO, PORQUE NO SABEMOS CUANTO TIEMPO VA A DEMORAR LA RESPUESTA, POR ESO SE USA ASYNC/AWAIT O PROMESAS PARA MANEJAR ESA ASINCRONIA

// const mensaje = "Hola mundo";

// const obtenerDatosAsync = async () => {
//   try {
//     //página jsonplaceholder es un sitio de prueba que devuelve datos en formato JSON, ideal para practicar con fetch y async/await
//     const respuesta = await fetch("https://jsonplaceholder.typicode.com/users");

//     if (!respuesta.ok) {
//       console.error.log("Hubo un error al intentar traer los datos");
//     }
//     const datos = await respuesta.json();
//     console.log(datos[5]); //traigo el sexto usuario de la lista, porque el índice empieza en 0
//     console.log(datos[5].name); //traigo el nombre del sexto usuario
//   } catch (error) {
//     console.error("Error al procesar la petición:", error.message);
//   }
// };

// obtenerDatosAsync();
// console.log(mensaje);

//TABLA

const tabla = document.getElementById("tabla");

const obtenerDatosAsync = async () => {
  try {
    const respuesta = await fetch("https://jsonplaceholder.typicode.com/users");
    const datos = await respuesta.json();
    if (!respuesta.ok) {
      console.error.log("Hubo un error al intentar traer los datos", error);
    } else {
      datos.forEach((usuario) => {
        const fila = document.createElement("tr");
        fila.innerHTML = `
        <td>${usuario.name}</td>
        <td>${usuario.email}</td>
      `;
        tabla.appendChild(fila);
      });
    }
  } catch (error) {
    console.error("Error al procesar la petición:", error.message);
  }
};

obtenerDatosAsync();

//AXIOS

//PARA AXIOS NECESITAMOS NODEJS, PORQUE ES UNA LIBRERÍA DE JAVASCRIPT QUE SE EJECUTA EN EL LADO DEL SERVIDOR, Y NOS PERMITE HACER PETICIONES HTTP DE MANERA MÁS SENCILLA Y CON MÁS FUNCIONALIDADES QUE EL MÉTODO FETCH NATIVE DE JAVASCRIPT

const getPosts = async () => {
  try {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/posts",
    );
    console.log(response.data);
  } catch (error) {
    console.error("Error al obtener los posts:", error.message);
  } finally {
    console.log("Petición finalizada");
  }
};

// axios
//   .put("https://jsonplaceholder.typicode.com/users/1", {
//     params: {
//       postId: 5,
//     },
//   })
//   .then((response) => {
//     console.log("Usuario actualizado:", response.data);
//   })
//   .catch((error) => {
//     console.error("Error al actualizar el usuario:", error.message);
//   })
//   .finally(() => {
//     console.log("Petición finalizada");
//   });

//VER BORRADO LÓGICO Y BORRADO FÍSICO, Y CUANDO USAR CADA UNO
