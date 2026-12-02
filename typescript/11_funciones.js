"use strict";
function calcularConsumo(potencia, timepo) {
    return potencia * timepo;
}
const potenciaMotor = 150;
const tiempoVuelo = 2;
const consumoTotal = calcularConsumo(potenciaMotor, tiempoVuelo);
console.log(`El consumo es: ${consumoTotal} kWh`);
function calcularPotenciaEfectiva(potenciaNominal, eficiencia, perdidas) {
    return potenciaNominal * eficiencia - perdidas;
}
const potencianominal = 200;
const eficiencia = 0.85;
const perdidas = 10;
const potenciaEfectiva = calcularPotenciaEfectiva(potencianominal, eficiencia, perdidas);
console.log(`La potencia efectiva es: ${potenciaEfectiva} kW`);
function puedoAtacar(energia, consumo, reserva, temperatura, incrementoTecnico) {
    const energiaDisponible = energia - consumo - reserva;
    const energiaRequerida = temperatura * incrementoTecnico;
    return energiaDisponible >= energiaRequerida;
}
const autorizado = puedoAtacar(100, 20, 10, 30, 1.5);
console.log(`¿Puedo atacar? ${autorizado ? 'Sí' : 'No'}`);
function calcularBalance(produccion, consumo, horas) {
    const balancePorHora = produccion - consumo;
    const balanceTotal = balancePorHora * horas;
    const superavit = produccion > consumo;
    return { balancePorHora, balanceTotal, superior: superavit };
}
const balance = calcularBalance(500, 300, 5);
console.log(balance);
console.log(`Balance por hora: ${balance.balancePorHora}`);
console.log(`Balance total: ${balance.balanceTotal}`);
console.log(`¿Producción superior al consumo? ${balance.superior ? 'Sí' : 'No'}`);
