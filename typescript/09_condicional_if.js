"use strict";
const potenciaOfensiva = 80;
const resisteciaBlindaje = 60;
const proximidad = 70;
const nivelDeAmenaza = potenciaOfensiva - resisteciaBlindaje + proximidad;
let clasificacion;
if (nivelDeAmenaza < 50) {
    clasificacion = "Baja";
}
else if (nivelDeAmenaza >= 50 && nivelDeAmenaza < 100) {
    clasificacion = "Media";
}
else if (nivelDeAmenaza >= 100 && nivelDeAmenaza < 150) {
    clasificacion = "Alta";
}
else {
    clasificacion = "Extrema";
}
console.log(`Nivel de amenaza: ${nivelDeAmenaza}`);
console.log(`Clasificación: ${clasificacion}`);
const energia = 7000;
const consumoVuelo = 3000;
const ReservaEnergia = 2000;
const estadoVuelo = energia - consumoVuelo >= ReservaEnergia ? "Vuelo seguro" : "Vuelo en riesgo";
console.log(`Estado del vuelo: ${estadoVuelo}`);
const produccionSensor = null;
const produccionEmergencia = 1500;
const produccionEstimada = produccionSensor ?? produccionEmergencia;
console.log(`Producción estimada: ${produccionEstimada}`);
