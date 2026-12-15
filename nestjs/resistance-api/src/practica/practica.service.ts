import { Injectable } from '@nestjs/common';

@Injectable()
export class PracticaService {

    saludar(nombre: string): any {
        return {
            mensaje: "Consulta Exitoda",
            saludo: "Hola estimado, " + nombre
        }
    }

    suma(numero1: string, numero2: string): any {
        return {
            mensaje: "Suma exitosa",
            resultado: Number(numero1) + Number(numero2)
        }
    }

    calculadora(body: any): any {
        let numero1Number: number = Number(body.number1);
        let numero2Number: number = Number(body.number2);
        let resultado: number;
        if (body.operacion === "suma") {
            resultado = numero1Number + numero2Number;
        } else if (body.operacion === "resta") {
            resultado = numero1Number - numero2Number;
        } else if (body.operacion === "multiplicacion") {
            resultado = numero1Number * numero2Number;
        } else if (body.operacion === "division") {
            resultado = numero1Number / numero2Number;
        } else {
            return {
                mensaje: "Operacion no valida",
                resultado: null
            }
        }
        return {
            mensaje: "Consulta Exitosa",
            resultado: resultado
        }
    }

    tablaMultiplicar(numero: string, hasta: string):
        Array<{ expresion: string; resultado: number }> {
        let numeroNumber: number = Number(numero);
        let hastaNumber: number = Number(hasta);

        const filas: Array<{ expresion: string; resultado: number }> = [];
        for (let i = 1; i <= hastaNumber; i++) {
            filas.push(
                {
                    expresion: `${numeroNumber}x${i}`,
                    resultado: numeroNumber * i
                })
        }
        return filas;

    }
    promedio(numbers: number[]): any {
        let suma: number = 0;
        for (let i = 0; i <= numbers.length; i++) {
            suma += numbers[i];
        }
        return {
            mensaje: "Operacion Exitosa",
            promedioCalculado: suma / numbers.length
        }

    }

    calcularArea(base: string, altura: string): any{
        let baseNumber: number = Number(base)
        let alturaNumber: number = Number(altura)
        
        return{
            mensaje: "Area Calculada",
            area: (baseNumber * alturaNumber)/2
        }
    }
}
