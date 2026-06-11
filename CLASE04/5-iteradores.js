//Iteradores

const tecnologias = ["JavaScript", "Python", "Java", "C++"];
for (let i = 0; i < tecnologias.length; i++) {
  //   console.log(tecnologias[i]);
}

//foreach

tecnologias.forEach((tecno) => {
  //   console.log(tecno);
});

//for of

for (const tecno of tecnologias) {
  console.log(tecno);
}

//map devuelve un nuevo array con los resultados de la función aplicada a cada elemento del array original

tecnologias.map((tecno) => {
  console.log(tecno);
});

//Map me permite almacenar no solo iterar como el foreach
const miResultado = tecnologias.map((tecno) => {
  return tecno.toUpperCase();
});

console.log(miResultado);
