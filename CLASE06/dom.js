//DOM (Document Object Model) es el puente entre el HTML y el JavaScript, es una representación estructurada del documento HTML que permite a los desarrolladores interactuar con él a través de JavaScript. El DOM representa cada elemento HTML como un objeto, lo que facilita la manipulación de la estructura, el estilo y el contenido de la página web.

//Seleccionar elementos del DOM

// const parrafo = document.getElementById("parrafo");
// const parrafo2 = document.querySelector(".parrafo");
// const parrafo3 = document.getElementsByClassName("parrafo");

//Manipular el contenido de los elementos

// parrafo.textContent = "Hola alumnos";
// parrafo.innerHtml = "Hola alumnos"; NO SE USA
// parrafo.innerText = "Hola alumnos";

// const input = document.getElementById("input");
// const boton = document.getElementById("boton");
// const mensaje = document.getElementById("mensaje");

// const mostrarMensaje = () => {
//   mensaje.textContent = input.value;
//   mensaje.style.color = "blue";
// };
// // boton.addEventListener("click", mostrarMensaje);
// boton.addEventListener("click", () => {
//   mostrarMensaje();
// });

//FORMULARIO

const inputUsuario = document.getElementById("inputUsuario");
const inputPassword = document.getElementById("usuarioPassword");
const botonLogin = document.getElementById("botonLogin");
const mensajeLogin = document.getElementById("mensajeLogin");

//Validaciones

const validarCredenciales = () => {
  const usuarioRegistrado = "Lourdes";
  const passwordRegistrado = "1234";

  if (
    inputUsuario.value === usuarioRegistrado &&
    inputPassword.value === passwordRegistrado
  ) {
    mensajeLogin.textContent = `Bienvenido ${usuarioRegistrado}`;
    mensajeLogin.style.color = "green";
  } else {
    alert("Credenciales incorrectas");
  }
};

botonLogin.addEventListener("click", validarCredenciales);
