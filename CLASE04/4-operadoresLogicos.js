//Operadores Lógicos

/*
> mayor que
< menor que
>= mayor o igual que
<= menor o igual que
== igual a (compara solo valor)
!= distinto de
=== estrictamente igual a (compara valor y tipo)
!== estrictamente distinto de (compara valor y tipo)
*/

if (5 == 5) {
  console.log("5 es igual a 5");
} else {
  console.log("5 no es igual a 5");
}

const numero1 = 5; //tipo number
const numero2 = "5"; //tipo string
if (numero1 === numero2) {
  console.log("numero1 es estrictamente igual a numero2");
} else {
  console.log("numero1 no es estrictamente igual a numero2");
}

const edad = 18;
if (edad < 18) {
  console.log("La persona es menor de edad");
} else {
  console.log("La persona es mayor de edad");
}

//Otros operadores lógicos

/* 
&& operador lógico AND: devuelve true si ambas condiciones son verdaderas
|| operador lógico OR: devuelve true si al menos una de las condiciones es verdadera
! operador lógico NOT: devuelve true si la condición es falsa, y false si la condición es verdadera
*/
