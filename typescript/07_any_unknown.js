"use strict";
let lecturaSensor = "8500";
lecturaSensor = 8500;
lecturaSensor = true;
lecturaSensor = null;
let lecturaSensor2 = "8500";
lecturaSensor2 = 8500;
let reacargarEnergia = 1500;
const energiaTotal = lecturaSensor2 + reacargarEnergia;
console.log(`Energia total: ${energiaTotal}`); // Energia total: 10000
lecturaSensor2 = 8500;
const energiaTotal2 = lecturaSensor2 + reacargarEnergia;
console.log(`Energia total 2: ${energiaTotal2}`); // Energia total 2: 10000
const lecturaSensor3 = "8500";
if (typeof lecturaSensor3 === "string") {
    const energiaTotal3 = parseInt(lecturaSensor3) + reacargarEnergia;
    console.log(`Energia total 3: ${energiaTotal3}`); // Energia total 3: 10000
}
else {
    console.log("El valor de lecturaSensor3 no es una cadena de texto.");
}
function emergenciaReactor(mensaje) {
    throw new Error(mensaje);
}
const temperatura = 1200;
const limiteCritico = 1000;
if (temperatura > limiteCritico) {
    emergenciaReactor("¡Alerta! La temperatura del reactor ha superado el límite crítico.");
}
console.log("El programa continúa ejecutándose después de la emergencia del reactor.");
