const inputTarea = document.getElementById("tarea");
const btnAgregar = document.getElementById("boton");
const listaTareas = document.getElementById("lista-tareas");

const agregarTarea = () => {
  const tarea = inputTarea.value.trim();
  if (!tarea) {
    alert("Por favor, escribe una tarea.");
  } else {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = tarea;
    // li.appendChild(span);
    // listaTareas.appendChild(li);
    // inputTarea.value = "";

    //Botones

    const btnCompletar = document.createElement("button");
    btnCompletar.textContent = "Completar";
    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";

    //eventos de los botones

    btnCompletar.addEventListener("click", () => {
      span.style.textDecoration = "line-through";
      btnCompletar.disabled = true;
    });

    btnEliminar.addEventListener("click", () => {
      li.remove();
    });

    //appedchild añade abajo, prepend añade arriba

    li.appendChild(span);
    li.appendChild(btnCompletar);
    li.appendChild(btnEliminar);
    listaTareas.appendChild(li);
    inputTarea.value = "";
  }
};

btnAgregar.addEventListener("click", agregarTarea);
