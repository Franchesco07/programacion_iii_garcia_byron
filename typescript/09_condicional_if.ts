const potenciaOfensiva: number = 80;
const resisteciaBlindaje: number = 60;
const proximidad: number = 70;

const nivelDeAmenaza: number = potenciaOfensiva - resisteciaBlindaje + proximidad;

let clasificacion: "Baja" | "Media" | "Alta" | "Extrema";

if (nivelDeAmenaza < 50) {
  clasificacion = "Baja";
} else if (nivelDeAmenaza >= 50 && nivelDeAmenaza < 100) {
  clasificacion = "Media";
} else if (nivelDeAmenaza >= 100 && nivelDeAmenaza < 150) {
  clasificacion = "Alta";
} else {
  clasificacion = "Extrema";
}

console.log(`Nivel de amenaza: ${nivelDeAmenaza}`);
console.log(`Clasificación: ${clasificacion}`);

const energia: number = 7000;
const consumoVuelo: number = 3000;
const ReservaEnergia: number = 2000;

const estadoVuelo: string = energia - consumoVuelo >= ReservaEnergia ? "Vuelo seguro" : "Vuelo en riesgo";
console.log(`Estado del vuelo: ${estadoVuelo}`);


const produccionSensor: number | null = null;

const produccionEmergencia: number = 1500;

const produccionEstimada: number = produccionSensor ?? produccionEmergencia;
console.log(`Producción estimada: ${produccionEstimada}`);