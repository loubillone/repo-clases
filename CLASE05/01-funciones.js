//funciones

//Function Declaration => Declaración de función
//Único caracter que se puede usar para declarar una función es guión bajo "_"
function sumar(numero1, numero2) {
  console.log(numero1 + numero2);
}

sumar(5, 10); //argumentos

//Parámetros por defecto
function suma(num1, num2 = 50) {
  console.log(num1 + num2);
}

suma(5);

//Function Expression => Expresión de función
//Almacenar una función dentro de una variable
const multiplicar = function (num1, num2) {
  console.log(num1 * num2);
};
multiplicar(5, 10);

//Arrow Function => Función flecha
//Sintaxis más corta para escribir funciones
const dividir = (num1, num2) => {
  console.log(num1 / num2);
};
dividir(10, 5);

//En una sola línea, sin llaves ni return explícito
const restar = (num1, num2) => console.log(num1 - num2);
restar(10, 5);

//Return => Retornar un valor desde una función

//Declaración de función
function sumando(num1, num2) {
  return num1 + num2; //Retorna el resultado de la suma
}

let resultado = sumando(5, 10); //Almacena el valor retornado en una variable
console.log(resultado); //Imprime el resultado
