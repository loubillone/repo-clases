//ARRAYS
//                     1        2         3         4          5         6
const tecnologias = ["HTML", "CSS", "JavaScript", "React", "Node.js", "Vue.js"];
// console.log(tecnologias);
// console.table(tecnologias);

//Acceder a un elemento del array
console.log(tecnologias[0]); //HTML
console.log(tecnologias[3]); //React

//Modificar un elemento del array
tecnologias[1] = "Typescript";
console.log(tecnologias);

//Desestructuración de arrays
const [cualquiera, css, js, react, node, vue] = tecnologias;
console.log(cualquiera); //HTML va por posición

//Forma tradicional de desestructurar un array
const tecnologiaFavotita = tecnologias[2];
console.log(tecnologiaFavotita); //JavaScript
