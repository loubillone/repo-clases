//Metodos de arrays

const tecnologias = ["HTML", "CSS", "JS", "React"];

//push: agrega un elemento al final del array
tecnologias.push("typescript");
console.log(tecnologias);

//shift: elimina el primer elemento del array
tecnologias.shift();
console.log(tecnologias);

//Spread operator: permite crear una copia de un array o combinar varios arrays en uno nuevo
const tecnologias2 = [...tecnologias];
tecnologias2.push("Angular");
console.log(tecnologias);
console.log(tecnologias2);

//filter: permite crear un nuevo array con los elementos que cumplen una condición
const tecnologiasFiltradas = tecnologias.filter((tecnologia) => {
  if (tecnologia == "React") {
    return tecnologia;
  }
});
console.log(tecnologiasFiltradas);
