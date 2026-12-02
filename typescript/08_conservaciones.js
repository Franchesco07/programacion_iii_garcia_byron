"use strict";
const energiaRecibida = 8500;
const recargaEnergia = 1500;
//Conservación de string a nùmero usando pardeInt
const energiaTotal = parseInt(energiaRecibida.toString()) + recargaEnergia;
console.log(`Energia total: ${energiaTotal}`); // Energia total: 10000
//Conservación de string a nùmero usando pardeInt
const energiaTotalNumero = Number(energiaRecibida.toString()) + recargaEnergia;
console.log(`Energia total: ${energiaTotalNumero}`); // Energia total: 10000
// Otra forma de conservaciòn usando el operador unario +
const energiaTotal2 = +energiaRecibida + recargaEnergia;
console.log(`Energia total 2: ${energiaTotal2}`); // Energia total 2: 10000
// Conservación de nùmero a string 
const energiaTotalString = energiaTotal.toString();
console.log(`Energia total como string: ${energiaTotalString}`); // Energia total como string: 10000
const energiaTotalString2 = "255_7";
const energiaTotalNumero2 = parseFloat(energiaTotalString2) + recargaEnergia;
console.log(`Energia total (usando parseFloat): ${energiaTotalNumero2}`); // Energia total 2: 2557
