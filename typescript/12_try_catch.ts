console.log('Iniciando sistema fotónico....')
try {
    const lectura = '{"Energia": }';
    const datos = JSON.parse(lectura);
    console.log('Datos leidos correctos:', datos);
} catch (error) {
    console.log('Error al leer los datos', error)
} finally {
    console.log('Finalmente sistema fotónico....')
}
console.log('Sistema fotónico finaliza ');


function calcularEnergiaRestante(energia: number, consumo: number, reserva: number): number {
    if (consumo < energia) {
        throw new Error('El termino no puede ser mayor que energia')
    }
    return energia - consumo - reserva;

}

try {
    const energiaRestante = calcularEnergiaRestante(7000, 13000, 1000)
    console.log('Energia restante: ${energiaRestante} kwh')

}catch (error) {
    console.log('error al calcular la energia restante:', error)
}
