function calcularConsumo(potencia: number, timepo: number): number {
  return potencia * timepo;
}

const potenciaMotor: number = 150;
const tiempoVuelo: number = 2;
const consumoTotal: number = calcularConsumo(potenciaMotor, tiempoVuelo);

console.log(`El consumo es: ${consumoTotal} kWh`);

function calcularPotenciaEfectiva(potenciaNominal: number, eficiencia: number, perdidas: number): number {
  return potenciaNominal * eficiencia - perdidas;
}

const potencianominal: number = 200;
const eficiencia: number = 0.85;
const perdidas: number = 10;

const potenciaEfectiva: number = calcularPotenciaEfectiva(potencianominal, eficiencia, perdidas);
console.log(`La potencia efectiva es: ${potenciaEfectiva} kW`);

function puedoAtacar(energia: number , consumo: number, reserva: number, temperatura: number, incrementoTecnico: number): boolean {
  const energiaDisponible: number = energia - consumo - reserva;
  const energiaRequerida: number = temperatura * incrementoTecnico;

  return energiaDisponible >= energiaRequerida;
}

const autorizado: boolean = puedoAtacar(100, 20, 10, 30, 1.5);
console.log(`¿Puedo atacar? ${autorizado ? 'Sí' : 'No'}`);

function calcularBalance(produccion:number, consumo:number, horas: number):
{
    balancePorHora: number;
    balanceTotal: number;
    superavit: boolean;
    observaciones : string;
} {
  const balancePorHora: number = produccion - consumo;
  const balanceTotal: number = balancePorHora * horas;
  const superavit : boolean = produccion > consumo;
  return { balancePorHora, balanceTotal, superavit, observaciones: superavit ? 'Produccion excede el consumo' : 'consumo excede la produccion' };
}

const balance = calcularBalance(500, 300, 5);
console.log(balance);
console.log(`Balance por hora: ${balance.balancePorHora}`);
console.log(`Balance total: ${balance.balanceTotal}`);
console.log(`¿Producción superior al consumo? ${balance.superavit ? 'Sí' : 'No'}`);

interface estadoVuelo {
    energia: number,
    consumo: number,
    reserva: number,
    temperatura: number,
    incrementoTecnico: number
}

function evaluarEstadoVuelo(estado: estadoVuelo): string {
  const { energia, consumo, reserva, temperatura, incrementoTecnico } = estado;
  const puedeAtacar = energia - consumo  >= reserva && temperatura <= 100 * incrementoTecnico;

  if ( puedeAtacar) {
    return 'El avión está en condiciones de atacar.';
  } else {
    return 'El avión no está en condiciones de atacar.';
  }
}

const estadoActual: estadoVuelo = {
  energia: 120,
  consumo: 30,
  reserva: 20,
  temperatura: 80,
  incrementoTecnico: 1.2
};

const mensajeVuelo: string = evaluarEstadoVuelo(estadoActual);
console.log(`Resultado de la evaluacion: ${mensajeVuelo}`);

let energiaMazinger: number = 7000;
let energiaInstituto: number = 5000;
const capacidadMaxima: number = 10000;
const reservaInstituto: number = 1000;

function recargarMazinger(cantidadSolicitada: number): string {
  if (!Number.isInteger(cantidadSolicitada) || cantidadSolicitada <= 0) {
    return "Cantidad solicitada inválida. Debe ser un número entero positivo.";
  }

  const espacioDisponible: number = capacidadMaxima - energiaMazinger;

  if (cantidadSolicitada > espacioDisponible) {
    return `No se puede recargar. Solo se pueden recargar ${espacioDisponible} unidades de energía.`;
  }

  if (energiaInstituto - cantidadSolicitada < reservaInstituto) {
    return `No se puede recargar. El Instituto debe mantener una reserva mínima de ${reservaInstituto} unidades de energía.`;
  }

  energiaMazinger += cantidadSolicitada;
  energiaInstituto -= cantidadSolicitada;

  return `Recarga exitosa. Energía de Mazinger: ${energiaMazinger}, Energía del Instituto: ${energiaInstituto}`;
}

console.log(recargarMazinger(2000)); 
console.log(recargarMazinger(4000)); 

console.table({ energiaMazinger, energiaInstituto });

function calcularPotencia(potenciaBase: number, eficiencia: number, aplificador?: number): number {
    let potenciaFinal: number = potenciaBase * eficiencia;
    if (aplificador) {
        potenciaFinal *= aplificador;
    }
    return potenciaFinal;
}

const potenciaBase: number = 200;
const eficiencial: number = 0.85;
const potenciaConAmplificador: number = calcularPotencia(potenciaBase, eficiencial, 1.2);
console.log(`Potencia con amplificador: ${potenciaConAmplificador} kW`);
const potenciaSinAmplificador: number = calcularPotencia(potenciaBase, eficiencial);
console.log(`Potencia sin amplificador: ${potenciaSinAmplificador} kW`);

function calcularDistanciaVuelo(energia: number,velocidad:number,consumoMinuto: number = 200,reserva: number = 2500):
number {
    const energiaUtilizable: number = Math.max(0, energia - reserva);
    const minutoVuelo: number = energiaUtilizable / consumoMinuto;
    const horasVuelo: number = minutoVuelo / 60;
    return horasVuelo;
}
const energiaDisponible: number = 7000;
const velocidadVuelo: number = 300;
const distaciaMaxima: number = calcularDistanciaVuelo(energiaDisponible, velocidadVuelo);
console.log(`Distancia máxima de vuelo: ${distaciaMaxima.toFixed(2)} km`);
const distaciaMaximaConParametros: number = calcularDistanciaVuelo(energiaDisponible, velocidadVuelo, 250, 2000);
console.log(`Distancia máxima de vuelo con parámetros personalizados: ${distaciaMaximaConParametros.toFixed(2)} km`);

